import express, { Request, Response } from 'express';
import cors from 'cors';
import { AzureOpenAI } from 'openai';

const app = express();
const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3001;

app.use(cors());
app.use(express.json());

// Azure AI Foundry configuration
const endpoint = process.env.AZURE_ENDPOINT || "https://erik-8360-resource.cognitiveservices.azure.com/";
const modelName = process.env.AZURE_MODEL_NAME || "gpt-5-mini";
const deployment = process.env.AZURE_DEPLOYMENT || "gpt-5-mini";
const apiVersion = process.env.AZURE_API_VERSION || "2024-12-01-preview";
const apiKey = process.env.AZURE_API_KEY;

if (!apiKey) {
  console.warn('Warning: AZURE_API_KEY not set in environment variables');
}

// Initialize Azure OpenAI client
function createAzureClient() {
  if (!apiKey) {
    throw new Error('Azure API key is not configured');
  }
  const options = { 
    endpoint, 
    apiKey, 
    deployment, 
    apiVersion 
  };
  return new AzureOpenAI(options);
}

// Chat completion endpoint
app.post('/api/chat', async (req: Request, res: Response) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    if (!apiKey) {
      return res.status(500).json({ error: 'Azure API key is not configured on the server' });
    }

    const client = createAzureClient();

    const response = await client.chat.completions.create({
      messages: [
        { role: "system", content: "You are a helpful assistant." },
        { role: "user", content: message }
      ],
      max_completion_tokens: 16384,
      model: modelName
    });

    console.log(response);

    const content = response.choices[0]?.message?.content || 'No response generated';
    
    res.json({ 
      content,
      usage: response.usage 
    });
  } catch (error: any) {
    console.error('Error calling Azure OpenAI:', error);
    res.status(500).json({ 
      error: 'Failed to get response from Azure AI',
      details: error.message 
    });
  }
});

app.get('/health', (req: Request, res: Response) => {
  res.json({ status: 'ok' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

