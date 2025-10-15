# VaktaAI - AI-Powered Study Companion

## Overview
VaktaAI is an AI-powered educational platform designed to be a comprehensive study companion, offering an AI Tutor, Document Chat, Quiz Generation, Study Plan Management, and Smart Notes. It supports multilingual learning (English, Hindi) across various content formats (PDFs, videos, audio, web content). The platform aims to provide grounded, citation-based AI responses to prevent hallucination, alongside a "fast, calm UI" with minimal navigation, real-time streaming, keyboard-first interactions, and strong accessibility. VaktaAI's vision is to revolutionize personalized education through adaptive AI.

## Recent Changes
**2025-10-11**: 
- **CRITICAL FIX: Audio-Phoneme Sync Desynchronization** - Fixed lip sync timing issues where audio and lip movements were out of sync. Root cause was hardcoded 1000ms duration for ALL TTS chunks regardless of actual audio length. Short chunks (500ms) caused lips to move after audio ended; long chunks (3000ms) caused audio to play without lip sync. Now using actual audio `ended` event instead of setTimeout with estimated duration, ensuring perfect synchronization between audio playback and Unity avatar lip movements.
- **CRITICAL FIX: Semantic Cache Bug** - Fixed embedding normalization issue causing wrong cache hits. Embeddings were unnormalized (dot product 30-50 range) but threshold was 0.95, causing ANY similarity >0.95 to hit cache. Now embeddings are normalized (0-1 range) with 0.90 threshold for proper duplicate detection. Cache temporarily disabled while old unnormalized cache expires.
- **CRITICAL: Backend TTS Duplication FIXED** - Moved deduplication check INSIDE `generateAndStreamSentenceTTS()` function to prevent TTS generation BEFORE it starts. Root cause was TTS promises were already scheduled when duplicate check ran in streaming callback. Now `processedSentences` Set is passed to TTS function and checked BEFORE any Polly/phoneme synthesis, completely eliminating duplicate audio generation in both voice and text flows.
- **STREAMING CHUNK DEDUPLICATION FIX** - Replaced content-based with index-based deduplication using `chunkIndex` tracking. Backend sends sequential chunk indices in AI_RESPONSE_CHUNK messages; frontend tracks received indices per messageId to prevent duplicate processing from retries/network issues while preserving legitimate repeated words.
- **BROWSER TTS FALLBACK** - When Unity avatar is not ready (CLOSED state), TTS audio now plays via browser Web Audio API instead of being rejected silently. Ensures users always hear AI responses regardless of avatar state.
- **DUAL OUTPUT ROUTING FIX** - Backend now saves `chat_md` (rich markdown) from dual output as message `content` for display, and `speak_ssml` (natural SSML) in `metadata.speakSSML` for TTS playback. Previously only saved raw streaming text.
- **PERSONA ENUM MAPPING** - Fixed ZodError by mapping session personaId ('garima'/'amit') to dual output persona enum ('Priya'/'Amit'). Garima → Priya mapping applied in both voice and text query flows.
- **MAJOR: Integrated TTS SSML Dual Output service for voice and text flows** - Both voice and text WebSocket responses now generate proper SSML metadata using `generateDualOutput()` after streaming completes. Messages saved with `speakSSML` and `speakMeta` for proper phoneme-based TTS and avatar lip-sync. Includes robust fallback to basic SSML on errors.
- **Fixed duplicate message display bug** - Improved streaming response clearing logic to immediately clear when matching DB message appears, eliminating race condition where both streaming and DB messages displayed simultaneously
- **Fixed TTS endpoint backwards compatibility** - Made `/session/tts-with-phonemes` accept both 'text' and 'ssml' fields with automatic text-to-SSML conversion
- **CRITICAL FIX: TTS rejection race condition resolved** - Added avatar state synchronization to SmartTTSQueue in useVoiceTutor hook. Avatar state (CLOSED → LOADING → READY) now automatically updates TTS queue via useEffect, preventing greeting TTS rejection when avatar not ready
- Fixed TTS phoneme generation race condition - Changed WebSocket `AI_RESPONSE_COMPLETE` handler from `invalidateQueries` to `refetchQueries` with await to ensure SSML metadata is available before auto-play triggers
- Added SSML metadata to greeting messages - Welcome messages now include speakSSML and speakMeta for proper phoneme-based TTS with Unity lip-sync
- Fixed avatar state WebSocket routing - Avatar state notifications now use the correct voice tutor WebSocket instead of global service
- Improved error handling - Added try-catch fallback for SSML generation and graceful reconnection handling in avatar state sync

## User Preferences
Preferred communication style: Simple, everyday language (Hindi/English/Hinglish mix for Indian students).

## System Architecture

### Frontend
- **Framework & Build System**: React with TypeScript, Vite, Wouter, TanStack Query.
- **UI Component System**: Radix UI, shadcn/ui (New York style), Tailwind CSS, Lucide icons.
- **Design System**: Sarvam AI-Inspired Modern Design with a purple/indigo gradient palette, glassmorphism, enhanced shadows, and custom animation tokens. It is fully responsive and mobile-first.
- **UI/UX Decisions**: Material Design compliant global modal system, premium gradient-based chat UI. A 7-phase conversational tutor system with visual indicators, adaptive learning, and emotion detection. Voice tutor interactions include real-time waveform visualization. Document chat features an upload-first layout, OCR, suggested questions, and citation preview.
- **Unity 3D Avatar Integration**: Features a 4-state interactive avatar with global persistent Unity rendering. TTS automatically routes through the Unity avatar with browser fallback, and includes Phoneme-Based Lip Sync using AWS Polly Speech Marks.

### Backend
- **Server Framework**: Express.js with TypeScript, RESTful API, session-based authentication.
- **Database Layer**: PostgreSQL with pgvector, Drizzle ORM, Neon serverless driver, supporting multi-tenant design.
- **AI Integration**: Utilizes OpenAI API (GPT-4o, GPT-4o-mini), Google Gemini Flash 1.5, and Anthropic Claude Haiku. Features include streaming responses, structured output, document processing, citation tracking (RAG), and local embedding generation (all-MiniLM-L6-v2). Agentic RAG for DocChat incorporates planning agents, specialized tools, multi-step reasoning, self-reflection, and confidence scoring. Includes intelligent model routing, semantic caching, dynamic token management, and a Dynamic Language System. AI Tutor optimizes with intent classification, language-aware prompt engineering, emotion detection, dynamic response adaptation, and progressive hinting.
- **Voice Services & Unified WebSocket Protocol**: All AI Tutor interactions use a unified WebSocket protocol for real-time streaming. Integrates Sarvam AI (Saarika v2 STT, Bulbul v2 TTS) with AssemblyAI STT and AWS Polly TTS as fallbacks. The enhanced TTS pipeline includes Indian English math pronunciation, Hinglish math terms, physics unit normalization, intent+emotion prosody, Hinglish code-switching, and technical term capitalization. Streaming TTS uses real-time sentence-by-sentence generation with parallel synthesis. Optimizations include phrase-level TTS caching (Redis/in-memory), gzip audio compression, and Cache-Control headers. Reliability features include a circuit breaker pattern for TTS provider failover and avatar-aware TTS queueing (Smart TTS Queue with 5-state FSM).
- **File Storage**: AWS S3 for object storage, using presigned URLs.
- **Authentication and Authorization**: Custom email/password with bcrypt, server-side sessions in PostgreSQL, HTTP-only secure cookies, and session-based middleware.
- **Security Hardening**: Global and specific API rate limiting, Helmet.js, and environment-aware Content Security Policy (CSP).

## External Dependencies

### Third-Party APIs
- OpenAI API
- AWS S3
- Google Gemini API
- Anthropic API
- Sarvam AI (STT/TTS)
- AssemblyAI (STT)
- AWS Polly (TTS)

### Database Services
- Neon PostgreSQL
- Drizzle Kit
- Upstash Redis

### Frontend Libraries
- @tanstack/react-query
- wouter
- @radix-ui/*
- @uppy/*
- react-hook-form
- lucide-react
- Tesseract.js

### Backend Libraries
- express
- passport
- openid-client
- drizzle-orm
- multer
- connect-pg-simple
- memoizee
- @langchain/*
- ioredis
- @xenova/transformers