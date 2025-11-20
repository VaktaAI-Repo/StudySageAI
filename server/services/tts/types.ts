/**
 * TTS Multi-Provider System - Type Definitions
 */

export interface TTSOptions {
  voice?: string;
  speed?: number;
  pitch?: number;
  volume?: number;
  languageCode?: string;
}

export interface TTSResult {
  audioBuffer: Buffer;
  format: 'mp3' | 'wav' | 'ogg';
  duration?: number;
  provider: 'sarvam' | 'google' | 'polly';
  cached: boolean;
  phonemes?: Array<{
    time: number;
    type: string;
    value: string;
  }>;
}

export type TTSContext = 'avatar' | 'quick' | 'practice' | 'notification';

export interface TTSProvider {
  name: string;
  synthesize(text: string, options?: TTSOptions): Promise<Buffer>;
  isAvailable(): Promise<boolean>;
}

export interface TTSConfig {
  provider: 'sarvam' | 'google' | 'polly';
  options: TTSOptions;
  context: TTSContext;
}
