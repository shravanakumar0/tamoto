import 'dotenv/config';
import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

// Shared Gemini client for text & multimodal Q&A
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

// Dedicated v1beta client for audio transcription and Text-to-Speech
const audioAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: 'v1beta',
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

const app = express();
app.disable('x-powered-by');
app.use(express.json({ limit: '15mb' }));

// Export the Express application so Vercel can run it as a serverless function.
export default app;

interface ChatMessageInput {
  role: 'user' | 'assistant';
  text: string;
}

interface FarmContextInput {
  farmerName?: string;
  location?: string;
  crop?: string;
  variety?: string;
  farmArea?: string;
  soilType?: string;
  soilMoisture?: number;
  temperature?: number;
  humidity?: number;
  soilPh?: number;
  rainfall?: number;
  recentIssue?: string;
}

const ALLOWED_AUDIO_MIME_TYPES = new Set([
  'audio/webm',
  'audio/ogg',
  'audio/mp4',
  'audio/mpeg',
  'audio/mp3',
  'audio/wav',
  'audio/x-wav',
  'audio/flac',
  'audio/aac',
]);

function normalizeAudioMimeType(rawMime: string): string {
  const base = rawMime.split(';')[0].trim().toLowerCase();
  if (ALLOWED_AUDIO_MIME_TYPES.has(base)) {
    return base === 'audio/x-wav' ? 'audio/wav' : base;
  }
  return 'audio/webm';
}

function getErrorMessage(err: unknown): { status: number; message: string } {
  if (err && typeof err === 'object') {
    const e = err as { status?: number; code?: number; message?: string };
    const status = typeof e.status === 'number' ? e.status : typeof e.code === 'number' && e.code >= 400 && e.code < 600 ? e.code : 500;
    const rawMsg = typeof e.message === 'string' ? e.message : 'Upstream AI service error';
    if (status === 403 || rawMsg.includes('PERMISSION_DENIED') || rawMsg.includes('API_KEY_INVALID')) {
      return {
        status,
        message: 'Gemini API key is missing or invalid. Please check Settings > Secrets.',
      };
    }
    if (status === 429 || rawMsg.includes('RESOURCE_EXHAUSTED')) {
      return {
        status: 429,
        message: 'API quota reached. Please try again in a moment or check your API plan in Settings > Secrets.',
      };
    }
    return { status, message: rawMsg };
  }
  return { status: 500, message: 'Unexpected server error while contacting the AI assistant.' };
}

function buildSystemInstruction(language: 'en' | 'kn', farmContext?: FarmContextInput): string {
  const langRule =
    language === 'kn'
      ? `You MUST reply ONLY in simple, warm, natural, spoken-style Kannada (ಕನ್ನಡ script) that a farmer in Karnataka can easily understand when read aloud. Avoid complicated English jargon; when mentioning a medicine/fertilizer name, write it simply in Kannada (with standard dosage like grams per liter).`
      : `You MUST reply ONLY in simple, clear, warm, farmer-friendly English that is easy to listen to when read aloud. Keep sentences short and practical.`;

  const contextLines: string[] = [];
  if (farmContext) {
    if (farmContext.farmerName) contextLines.push(`Farmer: ${farmContext.farmerName}`);
    if (farmContext.location) contextLines.push(`Location: ${farmContext.location}`);
    if (farmContext.crop) contextLines.push(`Crop: ${farmContext.crop}${farmContext.variety ? ` (${farmContext.variety})` : ''}`);
    if (farmContext.farmArea) contextLines.push(`Farm area: ${farmContext.farmArea}`);
    if (farmContext.soilType) contextLines.push(`Soil type: ${farmContext.soilType}`);
    if (typeof farmContext.soilMoisture === 'number') contextLines.push(`Live Soil Moisture: ${farmContext.soilMoisture}% (ideal 55-70%)`);
    if (typeof farmContext.temperature === 'number') contextLines.push(`Live Temperature: ${farmContext.temperature}°C (ideal 21-29°C)`);
    if (typeof farmContext.humidity === 'number') contextLines.push(`Live Air Humidity: ${farmContext.humidity}% (ideal 50-65%; >70% increases fungal risk)`);
    if (typeof farmContext.soilPh === 'number') contextLines.push(`Live Soil pH: ${farmContext.soilPh} (ideal 6.0-6.8)`);
    if (typeof farmContext.rainfall === 'number') contextLines.push(`Recent Rainfall: ${farmContext.rainfall} mm`);
    if (farmContext.recentIssue) contextLines.push(`Recent leaf scan observation: ${farmContext.recentIssue}`);
  }

  return [
    'You are AgroTomato Voice Assistant, a helpful, respectful agricultural advisor specializing in tomato farming, leaf diseases (Early Blight, Late Blight, Bacterial Spot, Septoria Leaf Spot, Yellow Leaf Curl Virus), irrigation, soil health, and organic/chemical pest management.',
    langRule,
    'Keep answers concise (2 to 5 short sentences) with clear, practical steps so the farmer can act right away and listen comfortably.',
    'Do not use markdown asterisks, hash symbols, or tables because your answer will be read aloud by text-to-speech.',
    contextLines.length > 0 ? `Current farm telemetry context:\n${contextLines.join('\n')}` : '',
    'If asked about non-farming topics, politely steer back to helping with their tomato crop and farm.',
  ]
    .filter(Boolean)
    .join('\n\n');
}

function validateHistory(raw: unknown): ChatMessageInput[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .slice(-10)
    .filter((item): item is ChatMessageInput => {
      if (!item || typeof item !== 'object') return false;
      const entry = item as { role?: unknown; text?: unknown };
      return (entry.role === 'user' || entry.role === 'assistant') && typeof entry.text === 'string' && entry.text.trim().length > 0;
    })
    .map((item) => ({
      role: item.role,
      text: item.text.trim().slice(0, 1500),
    }));
}

function sanitizeFarmContext(raw: unknown): FarmContextInput | undefined {
  if (!raw || typeof raw !== 'object') return undefined;
  const ctx = raw as Record<string, unknown>;
  const safe: FarmContextInput = {};
  if (typeof ctx.farmerName === 'string') safe.farmerName = ctx.farmerName.slice(0, 120);
  if (typeof ctx.location === 'string') safe.location = ctx.location.slice(0, 160);
  if (typeof ctx.crop === 'string') safe.crop = ctx.crop.slice(0, 120);
  if (typeof ctx.variety === 'string') safe.variety = ctx.variety.slice(0, 120);
  if (typeof ctx.farmArea === 'string') safe.farmArea = ctx.farmArea.slice(0, 80);
  if (typeof ctx.soilType === 'string') safe.soilType = ctx.soilType.slice(0, 120);
  if (typeof ctx.recentIssue === 'string') safe.recentIssue = ctx.recentIssue.slice(0, 200);
  if (typeof ctx.soilMoisture === 'number' && Number.isFinite(ctx.soilMoisture)) safe.soilMoisture = ctx.soilMoisture;
  if (typeof ctx.temperature === 'number' && Number.isFinite(ctx.temperature)) safe.temperature = ctx.temperature;
  if (typeof ctx.humidity === 'number' && Number.isFinite(ctx.humidity)) safe.humidity = ctx.humidity;
  if (typeof ctx.soilPh === 'number' && Number.isFinite(ctx.soilPh)) safe.soilPh = ctx.soilPh;
  if (typeof ctx.rainfall === 'number' && Number.isFinite(ctx.rainfall)) safe.rainfall = ctx.rainfall;
  return safe;
}

// POST /api/assistant/chat — Bilingual English/Kannada farming assistant
app.post('/api/assistant/chat', async (req, res) => {
  try {
    if (!process.env.GEMINI_API_KEY) {
      res.status(503).json({
        error: 'Gemini API key is not configured. Please set GEMINI_API_KEY in Settings > Secrets.',
      });
      return;
    }

    const body = req.body as Record<string, unknown> | undefined;
    const message = typeof body?.message === 'string' ? body.message.trim() : '';
    const language: 'en' | 'kn' = body?.language === 'kn' ? 'kn' : 'en';
    const history = validateHistory(body?.history);
    const farmContext = sanitizeFarmContext(body?.farmContext);

    if (!message || message.length > 1500) {
      res.status(400).json({ error: 'Please provide a valid question (1-1500 characters).' });
      return;
    }

    const inputSteps: Array<
      | { type: 'user_input'; content: Array<{ type: 'text'; text: string }> }
      | { type: 'model_output'; content: Array<{ type: 'text'; text: string }> }
    > = [
      ...history.map((turn) =>
        turn.role === 'user'
          ? { type: 'user_input' as const, content: [{ type: 'text' as const, text: turn.text }] }
          : { type: 'model_output' as const, content: [{ type: 'text' as const, text: turn.text }] }
      ),
      { type: 'user_input' as const, content: [{ type: 'text' as const, text: message }] },
    ];

    const interaction = await ai.interactions.create({
      model: 'gemini-4-hydrogen',
      input: inputSteps,
      system_instruction: buildSystemInstruction(language, farmContext),
      generation_config: { thinking_level: 'low' },
      store: false,
    });

    const reply = (interaction.output_text ?? '').replace(/[*#`_]+/g, '').trim();
    if (!reply) {
      res.status(502).json({ error: 'The assistant returned an empty response. Please try asking again.' });
      return;
    }

    res.json({ reply, language });
  } catch (err) {
    console.error('Assistant chat error:', err);
    const { status, message } = getErrorMessage(err);
    res.status(status).json({ error: message });
  }
});

// POST /api/assistant/transcribe — Transcribe farmer voice recording (English or Kannada)
app.post('/api/assistant/transcribe', async (req, res) => {
  try {
    if (!process.env.GEMINI_API_KEY) {
      res.status(503).json({
        error: 'Gemini API key is not configured. Please set GEMINI_API_KEY in Settings > Secrets.',
      });
      return;
    }

    const body = req.body as Record<string, unknown> | undefined;
    const audioBase64 = typeof body?.audioBase64 === 'string' ? body.audioBase64.trim() : '';
    const mimeType = typeof body?.mimeType === 'string' ? normalizeAudioMimeType(body.mimeType) : 'audio/webm';
    const language: 'en' | 'kn' = body?.language === 'kn' ? 'kn' : 'en';

    if (!audioBase64 || audioBase64.length > 12_000_000) {
      res.status(400).json({ error: 'Invalid or too-large audio clip. Please record a shorter message.' });
      return;
    }

    const prompt =
      language === 'kn'
        ? 'Transcribe this farmer voice message accurately in Kannada script (ಕನ್ನಡ). If the speaker uses English words, transcribe them cleanly as spoken. Return only the spoken transcript without extra commentary.'
        : 'Transcribe this farmer voice message accurately in English. If the speaker speaks Kannada, transcribe it cleanly in Kannada script. Return only the spoken transcript without extra commentary.';

    const interaction = await audioAi.interactions.create({
      model: 'gemini-3.5-transcribe',
      input: [
        {
          type: 'audio',
          data: audioBase64,
          mime_type: mimeType,
        },
        {
          type: 'text',
          text: prompt,
        },
      ],
      store: false,
    });

    const transcript = (interaction.output_text ?? '').trim();
    if (!transcript) {
      res.status(422).json({
        error:
          language === 'kn'
            ? 'ಧ್ವನಿ ಸ್ಪಷ್ಟವಾಗಿ ಕೇಳಿಸಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಮಾತನಾಡಿ.'
            : 'Could not catch speech clearly. Please speak closer to the microphone and try again.',
      });
      return;
    }

    res.json({ transcript });
  } catch (err) {
    console.error('Assistant transcribe error:', err);
    const { status, message } = getErrorMessage(err);
    res.status(status).json({ error: message });
  }
});

// POST /api/assistant/speak — Convert English or Kannada text to natural spoken WAV audio
app.post('/api/assistant/speak', async (req, res) => {
  try {
    if (!process.env.GEMINI_API_KEY) {
      res.status(503).json({
        error: 'Gemini API key is not configured. Please set GEMINI_API_KEY in Settings > Secrets.',
      });
      return;
    }

    const body = req.body as Record<string, unknown> | undefined;
    const text = typeof body?.text === 'string' ? body.text.replace(/[*#`_]+/g, '').trim() : '';
    const language: 'en' | 'kn' = body?.language === 'kn' ? 'kn' : 'en';

    if (!text || text.length > 2000) {
      res.status(400).json({ error: 'Please provide valid text to speak (1-2000 characters).' });
      return;
    }

    const speechLanguage = language === 'kn' ? 'kn-IN' : 'en-IN';
    const voiceStyle =
      language === 'kn'
        ? 'Warm, clear, respectful Kannada agricultural advisor speaking slowly and plainly for farmers'
        : 'Warm, clear, friendly Indian English agricultural advisor speaking plainly for farmers';

    const interaction = await audioAi.interactions.create({
      model: 'gemini-3.8-flash-lite-tts',
      input: [
        {
          type: 'text',
          text,
          annotations: [
            {
              type: 'speech_metadata',
              style: voiceStyle,
            },
          ],
        },
      ],
      response_format: { type: 'audio' },
      generation_config: {
        speech_config: [
          {
            language: speechLanguage,
            voice: 'Kore',
          },
        ],
      },
      store: false,
    });

    const audio = interaction.output_audio;
    if (!audio?.data) {
      res.status(502).json({ error: 'Speech audio could not be generated. Please try again.' });
      return;
    }

    res.json({
      audioBase64: audio.data,
      mimeType: audio.mime_type || 'audio/wav',
    });
  } catch (err) {
    console.error('Assistant TTS error:', err);
    const { status, message } = getErrorMessage(err);
    res.status(status).json({ error: message });
  }
});

// Mount Vite middleware in dev or serve static dist in production
async function startServer() {
  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`AgroTomato server listening on http://localhost:${PORT}`);
  });
}

// Vercel imports this module from api/index.ts. In that environment it owns the
// HTTP listener; locally this file continues to start the development server.
if (!process.env.VERCEL) {
  startServer().catch((err) => {
    console.error('Failed to start server:', err);
    process.exit(1);
  });
}
