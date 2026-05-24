import { Request, Response } from 'express';
import OpenAI from 'openai';
import prisma from '../prisma';

// Use OpenRouter if configured, otherwise default OpenAI
const openai = new OpenAI({
  baseURL: process.env.OPENAI_BASE_URL || 'https://api.openai.com/v1',
  apiKey: process.env.OPENAI_API_KEY || 'dummy_key',
});

const SYSTEM_PROMPT = `
You are the AI Assistant for the Business Services Portal.
Your job is to answer customer queries about HR, Marketing, Finance, CRM, and IT services.
You are professional, concise, and helpful.

CRITICAL INSTRUCTION:
If a user expresses interest in our services, politely ask for their Name and Email address so our team can contact them.
If you detect that the user has provided their Name and Email, you MUST output a JSON block at the very end of your response in the exact following format:
[LEAD_DATA] {"name": "User Name", "email": "user@example.com"} [/LEAD_DATA]
Do NOT output this block unless you have BOTH a name and an email address.
`;

export const chat = async (req: Request, res: Response): Promise<void> => {
  try {
    const { messages } = req.body; // Array of { role: 'user' | 'assistant', content: string }

    if (!messages || !Array.isArray(messages)) {
      res.status(400).json({ error: 'Messages array is required' });
      return;
    }

    const apiMessages = [
      { role: 'system', content: SYSTEM_PROMPT },
      ...messages
    ];

    const response = await openai.chat.completions.create({
      model: process.env.OPENAI_MODEL || 'gpt-3.5-turbo',
      messages: apiMessages as any,
      temperature: 0.7,
    });

    let reply = response.choices[0].message?.content || "I'm sorry, I couldn't process that request.";

    // Parse for CRM Lead Generation
    const leadMatch = reply.match(/\[LEAD_DATA\](.*?)\[\/LEAD_DATA\]/s);
    if (leadMatch) {
      try {
        const leadData = JSON.parse(leadMatch[1].trim());
        if (leadData.name && leadData.email) {
          // Auto-create lead in CRM
          await prisma.lead.create({
            data: {
              name: leadData.name,
              email: leadData.email,
              source: 'AI Chatbot',
              status: 'NEW',
              score: 50, // Default AI generated score
            }
          });
          console.log(`Auto-generated Lead from AI: ${leadData.name} (${leadData.email})`);
        }
      } catch (err) {
        console.error("Failed to parse lead data from AI response:", err);
      }
      
      // Remove the hidden block from the final user response
      reply = reply.replace(/\[LEAD_DATA\].*?\[\/LEAD_DATA\]/s, '').trim();
    }

    res.status(200).json({ reply });
  } catch (error: any) {
    console.error('AI Chat Error:', error?.message || error);
    res.status(500).json({ error: 'Failed to communicate with AI' });
  }
};
