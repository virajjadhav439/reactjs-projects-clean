// --- Read .env file ---
import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import cors from 'cors';
import { GoogleGenerativeAI } from '@google/generative-ai';

// --- IMPORTS FOR FILE UPLOAD & VISION ---
import multer from 'multer'; // Handles multipart form data (files)
import fs from 'fs'; // Node's built-in file system for reading files
// ------------------------------------------

// --- IMPORTS FOR AUTH ---
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from './models/User.js'; // Import our User blueprint

// --- 1. Basic Setup ---
const app = express();
const PORT = 3000;

// --- 2. Middleware ---
app.use(cors());
app.use(express.json());

// --- Multer Setup (File Upload Storage) ---
const storage = multer.memoryStorage();
const upload = multer({ 
    storage: storage,
    limits: { fileSize: 5 * 1024 * 1024 } // 5MB limit 
});

// Helper function to convert Buffer to a Gemini GenerativePart format
function fileToGenerativePart(buffer, mimeType) {
  return {
    inlineData: {
      data: buffer.toString("base64"),
      mimeType
    },
  };
}

// --- 3. Gemini API Setup ---
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
if (!GEMINI_API_KEY) {
  console.error('FATAL ERROR: GEMINI_API_KEY is not defined in server/.env');
  process.exit(1);
}
const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ 
  model: "gemini-2.5-flash-preview-09-2025" 
});
console.log('✅ Gemini AI Model initialized.');

// --- 4. MongoDB Connection ---
const MONGO_URI = process.env.MONGO_URI;
if (!MONGO_URI) {
  console.error('FATAL ERROR: MONGO_URI is not defined in server/.env');
  process.exit(1);
}

mongoose.connect(MONGO_URI)
  .then(() => console.log('✅ MongoDB Connected!'))
  .catch(err => {
    console.error('❌ MongoDB Connection Error:', err);
    process.exit(1);
  });
// -----------------------------

// --- Helper function to create a login token (FIXED LOCATION) ---
// This function MUST be defined before it is used in the Auth routes (line 120)
const createToken = (userId) => {
  // Use a long expiration for development convenience
  return jwt.sign({ userId }, process.env.JWT_SECRET, {
    expiresIn: '7d' 
  });
};

// --- 5. API Endpoints (Routes) ---

// --- AUTH ROUTES (REAL!) ---
app.post('/api/auth/signup', async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: 'Email already in use.' });
    }
    const user = await User.create({ name, email, password, role });
    const token = createToken(user._id);
    console.log('✅ Real /api/auth/signup success:', { email });
    res.status(201).json({
      message: 'User created successfully!',
      token,
      user: { _id: user._id, name: user.name, email: user.email, role: user.role }
    });
  } catch (err) {
    console.error('Signup Error:', err);
    res.status(500).json({ error: 'Server error during signup.' });
  }
});

app.post('/api/auth/signin', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ error: 'Invalid credentials (email).' });
    }
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(400).json({ error: 'Invalid credentials (password).' });
    }
    const token = createToken(user._id);
    console.log('✅ Real /api/auth/signin success:', { email });
    res.status(200).json({
      message: 'User logged in successfully!',
      token,
      user: { _id: user._id, name: user.name, email: user.email, role: user.role }
    });
  } catch (err) {
    console.error('Signin Error:', err);
    res.status(500).json({ error: 'Server error during signin.' });
  }
});

// --- GENERATE CONTENT ROUTE (REAL) ---
app.post('/api/generate', async (req, res) => {
  try {
    const { contentType, language, prompt } = req.body;
    console.log('Real /api/generate hit with:', { contentType, language, prompt });
    const fullPrompt = `
      You are an expert ${contentType} writer for a teacher.
      The target language is: ${language}.
      The request is: ${prompt}
    `;
    const result = await model.generateContent(fullPrompt);
    const text = result.response.text();
    console.log('✅ Gemini API success:');
    res.status(200).json({ content: text });
  } catch (err) {
    console.error('Error calling Gemini API:', err);
    res.status(500).json({ 
      error: 'Error generating content from AI.',
      details: err.message 
    });
  }
});

// --- KNOWLEDGE BASE ROUTE (REAL) ---
app.post('/api/knowledge-base', async (req, res) => {
  try {
    const { question, language } = req.body;
    console.log('Real /api/knowledge-base hit with:', { question, language });
    const fullPrompt = `
      You are a helpful teaching assistant (Sahayak). 
      A user has a question. Provide a simple, clear, and easy-to-understand answer suitable for a grade school student.
      The target language is: ${language}.
      The question is: "${question}"
    `;
    const result = await model.generateContent(fullPrompt);
    const text = result.response.text();
    console.log('✅ Gemini API success:');
    res.status(200).json({ content: text });
  } catch (err) {
    console.error('Error calling Gemini API:', err);
    res.status(500).json({ 
      error: 'Error getting answer from AI.',
      details: err.message 
    });
  }
});

// --- DIFFERENTIATED LEARNING ROUTE (REAL & MULTIPART/VISION) ---
app.post('/api/differentiate', upload.array('files', 5), async (req, res) => {
  try {
    const { grades } = req.body;
    const files = req.files; 
    
    if (!files || files.length === 0) {
      return res.status(400).json({ error: 'No file uploaded.' });
    }

    const supportedFileTypes = ['image/jpeg', 'image/png', 'application/pdf'];
    const imageParts = files
      .filter(file => supportedFileTypes.includes(file.mimetype))
      .map(file => fileToGenerativePart(file.buffer, file.mimetype));

    if (imageParts.length === 0) {
       return res.status(400).json({ error: 'Please upload a JPEG, PNG, or PDF file.' });
    }

    const textPrompt = { text: `
      You are a specialized education assistant. Analyze the provided file(s) of a textbook page or handout. Based on the content of the file, generate a differentiated worksheet suitable for the following grade levels: Grade(s): ${grades}. The worksheet should include 3-5 questions. Format the output clearly with headers for each grade level and provide the worksheets in Markdown format.
    `};

    const contents = [textPrompt, ...imageParts];

    const response = await genAI.getGenerativeModel({ model: "gemini-2.5-flash" }).generateContent({
        contents: contents,
    });
    
    console.log('✅ Gemini Vision API success');
    res.status(200).json({ content: response.text });

  } catch (err) {
    console.error('Error in Differentiate route:', err);
    res.status(500).json({ 
      error: 'The AI could not process the file. Please try a simpler JPEG or PNG file.',
      details: err.message 
    });
  }
});

// --- VISUAL AIDS ROUTE (REAL) ---
app.post('/api/visual-aid', async (req, res) => {
  try {
    const { description, style } = req.body;
    console.log('Real /api/visual-aid hit with:', { description, style });

    const fullPrompt = `
      You are an assistant specialized in creating simple, easy-to-draw diagrams for teachers. 
      Based on the following request, generate a detailed, clear description 
      that a teacher can easily replicate on a blackboard. Do not generate the image itself, 
      only describe the steps or components for drawing it.
      Request: ${description}
      Style preference: ${style}.
    `;

    const result = await model.generateContent(fullPrompt);
    const text = result.response.text();

    console.log('✅ Gemini API success for Visual Aid');
    res.status(200).json({ content: text });

  } catch (err) {
    console.error('Error calling Visual Aid API:', err);
    res.status(500).json({ error: 'Error generating visual aid description from AI.', details: err.message });
  }
});


// --- LESSON PLANNER ROUTE (REAL) ---
app.post('/api/lesson-planner', async (req, res) => {
  try {
    const { subject, grade, topic, dynamicSubjects } = req.body;
    // Note: dynamicSubjects is a string array, already defined in the frontend
    const allSubjects = [subject, ...dynamicSubjects].filter(s => s && s.trim());
    console.log('Real /api/lesson-planner hit with:', { grade, topic, allSubjects });

    const fullPrompt = `
      You are a professional lesson planner for a teacher. 
      The teacher needs a detailed, structured weekly plan (5 days) for the specified topic and subjects.
      
      Requirements:
      1. **Target Grade:** Grade ${grade}
      2. **Main Topic/Unit:** ${topic}
      3. **Subjects Covered:** ${allSubjects.join(', ')}
      4. **Format:** Generate the output in **Markdown table format**. Structure the table with columns for Day, Time, and Activity.
      5. **Content:** For each day (Monday to Friday), include 3 distinct activities with estimated times (e.g., 9:00 - 9:45).
    `;

    const result = await model.generateContent(fullPrompt);
    const text = result.response.text();

    console.log('✅ Gemini API success for Lesson Planner');
    res.status(200).json({ content: text });

  } catch (err) {
    console.error('Error calling Lesson Planner API:', err);
    res.status(500).json({ error: 'Error generating lesson plan from AI.', details: err.message });
  }
});


// --- 6. Start the Server ---
app.listen(PORT, () => {
  console.log(`Backend server is running on http://localhost:${PORT}`);
});