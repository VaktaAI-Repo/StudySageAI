import { WebSocketServer, WebSocket } from 'ws';
import { Server } from 'http';
import { parse } from 'url';
import { progressiveProcessingService } from '../services/progressive/progressiveProcessingService';

export function setupDocumentProgressWS(server: Server): void {
  const wss = new WebSocketServer({ noServer: true });

  server.on('upgrade', (request, socket, head) => {
    const { pathname } = parse(request.url!, true);

    if (pathname?.startsWith('/ws/document/')) {
      wss.handleUpgrade(request, socket, head, (ws) => {
        wss.emit('connection', ws, request);
      });
    }
  });

  wss.on('connection', (ws: WebSocket, request) => {
    const pathname = parse(request.url!, true).pathname!;
    const documentId = pathname.split('/')[3]; // /ws/document/:id/progress

    console.log(`[WS] Client connected for document ${documentId}`);

    // Register connection
    progressiveProcessingService.registerConnection(documentId, ws);

    // Handle client messages
    ws.on('message', (message) => {
      try {
        const data = JSON.parse(message.toString());
        
        if (data.type === 'ping') {
          ws.send(JSON.stringify({ type: 'pong' }));
        } else if (data.type === 'get_status') {
          // Send current status
          progressiveProcessingService.getProcessingStatus(documentId)
            .then(status => {
              ws.send(JSON.stringify({
                type: 'status_update',
                ...status
              }));
            })
            .catch(error => {
              console.error('[WS] Failed to get status:', error);
            });
        }
      } catch (error) {
        console.error('[WS] Message parse error:', error);
      }
    });

    // Handle disconnect
    ws.on('close', () => {
      console.log(`[WS] Client disconnected for document ${documentId}`);
      progressiveProcessingService.cleanup(documentId);
    });

    // Handle errors
    ws.on('error', (error) => {
      console.error(`[WS] Error for document ${documentId}:`, error);
      progressiveProcessingService.cleanup(documentId);
    });
  });

  // Cleanup inactive connections every 5 minutes
  setInterval(() => {
    const activeConnections = progressiveProcessingService.getActiveConnections();
    console.log(`[WS] Active connections: ${activeConnections.size}`);
    
    for (const [documentId, count] of activeConnections) {
      if (count === 0) {
        progressiveProcessingService.cleanup(documentId);
      }
    }
  }, 5 * 60 * 1000);

  console.log('[WS] Document progress WebSocket server initialized');
}


