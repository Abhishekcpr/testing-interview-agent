import express from 'express';
import fs from 'fs/promises';
import dotenv from 'dotenv';
import { ChatGroq } from '@langchain/groq';
import { ConversationChain } from 'langchain/chains';
import { BufferMemory } from 'langchain/memory';



dotenv.config();

const app = express();
app.use(express.json());
app.use(express.static('frontend'));

const questions = (await fs.readFile('question.txt', 'utf-8')).split('\n\n');
const assessmentText = await fs.readFile('assessment.txt', 'utf-8');

const chat = new ChatGroq({
  apiKey: process.env.GROQ_API_KEY,
  model: 'mixtral-8x7b-32768',
});

const memory = new BufferMemory();
const chain = new ConversationChain({ llm: chat, memory });

let questionIndex = 0;

app.post('/api/next', async (req, res) => {
  const userAnswer = req.body.answer;
  const currentQuestion = questions[questionIndex] || "Thank you! Interview is complete.";

  // Ask Groq for follow-up or next question based on assessment
  const response = await chain.call({
    input: `Candidate answered: "${userAnswer}"\nAssessment: ${assessmentText}\nWhat should be the next question or follow-up?`,
  });

  questionIndex++;
  res.json({ question: response.response || currentQuestion });
});

app.listen(3000, () => console.log('Server running at http://localhost:3000'));
