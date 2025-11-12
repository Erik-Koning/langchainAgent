# Azure AI Foundry Chat Application

This is a Next.js application with a separate TypeScript server that connects to Azure AI Foundry.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create a `.env.local` file in the root directory with your Azure AI Foundry credentials:
```
AZURE_ENDPOINT=https://erik-8360-resource.cognitiveservices.azure.com/
AZURE_MODEL_NAME=gpt-5-mini
AZURE_DEPLOYMENT=gpt-5-mini
AZURE_API_VERSION=2024-12-01-preview
AZURE_API_KEY=<your-api-key>
PORT=3001
NEXT_PUBLIC_SERVER_URL=http://localhost:3001
```

**Note:** Replace `<your-api-key>` with your actual Azure AI Foundry API key. You can find this on the Deployments + Endpoint page once your model is deployed. The API key is stored securely on the server side only and is never exposed to the client.

## Running the Application

### Option 1: Run both servers separately (Recommended)

1. Start the TypeScript server:
```bash
npm run server
```

2. In a separate terminal, start the Next.js app:
```bash
npm run dev
```

### Option 2: Use Next.js API routes (Alternative)

If you prefer to use Next.js API routes instead of a separate server, you can move the server logic to `app/api/chat/route.ts`.

## Usage

1. Open your browser to `http://localhost:3000`
2. Enter your prompt in the text area
3. Click "Send Message" to get a response from Azure AI Foundry

## Project Structure

```
langchainAgent/
├── app/
│   ├── page.tsx          # Main frontend page
│   ├── layout.tsx         # Root layout
│   └── globals.css        # Global styles
├── server/
│   └── index.ts           # TypeScript Express server
├── package.json           # Dependencies
├── tsconfig.json          # TypeScript configuration
└── .env.local             # Environment variables (create this)
```

## Security Note

For production, consider:
- Storing the API key securely on the server side only
- Using environment variables that are not exposed to the client
- Implementing proper authentication and rate limiting

