#!/bin/bash

# VaktaAI Server Startup Script
echo "🚀 Starting VaktaAI Server..."

# Load environment variables
export DATABASE_URL="postgresql://gaurishankarsingh@localhost:5432/vaktaai"
export AWS_S3_BUCKET_NAME="doc-sathi"
export AWS_ACCESS_KEY_ID="AKIAXJWVZWH23Q7F3MP3"
export AWS_SECRET_ACCESS_KEY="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"
export AWS_REGION="ap-south-1"
export SESSION_SECRET="vaktaai-session-secret-key-2025-local"
export OPENAI_API_KEY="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"
export COHERE_API_KEY="4egHJPbOSiYdvHPNGWHFJpyzUzuEaNWjk8qLG11E"
export ANTHROPIC_API_KEY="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"
export GOOGLE_API_KEY="AIzaSyALupSyWFYJVjyrpZnhHf_WQdWEukO4F_A"
export SARVAM_API_KEY="sk_ccdgfh6n_tRfGS5up1JiE6IE8HxsWZRZR"
export PORT=3001

echo "✅ Environment variables loaded"
echo "📊 Database: $DATABASE_URL"
echo "🌐 Port: $PORT"
echo "🔑 OpenAI API: ${OPENAI_API_KEY:0:20}..."
echo "🔑 Cohere API: ${COHERE_API_KEY:0:20}..."

# Start the server
echo "🚀 Starting server..."
npm run dev

