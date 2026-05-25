const express = require('express');
const cors = require('cors');
const { GoogleGenerativeAI } = require('@google/generative-ai');
const fs = require('fs');
const path = require('path');

function loadEnvFile() {
  const envPath = path.join(process.cwd(), '.env');

  if (!fs.existsSync(envPath)) {
    return;
  }

  fs.readFileSync(envPath, 'utf8')
    .split(/\r?\n/)
    .forEach((line) => {
      const trimmed = line.trim();

      if (!trimmed || trimmed.startsWith('#')) {
        return;
      }

      const separatorIndex = trimmed.indexOf('=');

      if (separatorIndex === -1) {
        return;
      }

      const key = trimmed.slice(0, separatorIndex).trim();
      const value = trimmed.slice(separatorIndex + 1).trim().replace(/^['"]|['"]$/g, '');

      if (key && process.env[key] === undefined) {
        process.env[key] = value;
      }
    });
}

loadEnvFile();

const app = express();
app.use(cors());
app.use(express.json()); // For JSON parsing

// Define a simple test route
app.get('/api/hello', (req, res) => {
  res.json({ message: 'Hello from the server!' });
});

app.post('/api/generate-feedback', async (req, res) => {
  const { inputText } = req.body;
  const apiKey = process.env.GEMINI_API_KEY;
  const modelName = process.env.GEMINI_MODEL || 'gemini-2.5-flash';

  if (!apiKey) {
    return res.status(500).json({
      error: 'Missing GEMINI_API_KEY. Add a valid Gemini API key before generating feedback.',
    });
  }

  if (!inputText || !inputText.trim()) {
    return res.status(400).json({ error: 'Medical notes are required.' });
  }

  try {
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: modelName });
    const prompt = `Give feedback on these student medical notes:\n${inputText}`;
    const result = await model.generateContent(prompt);

    res.json({ feedback: result.response.text() });
  } catch (error) {
    console.error('Error generating Gemini feedback:', error.message);
    res.status(502).json({
      error: 'Gemini could not generate feedback. Check that the API key and model are valid.',
    });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
