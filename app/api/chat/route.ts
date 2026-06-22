import { GoogleGenAI } from "@google/genai";
import { NextRequest, NextResponse } from "next/server";

// Cache client for lazy initialization
let aiClient: GoogleGenAI | null = null;

function getAiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is not configured in the host environment settings.");
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

export async function POST(req: NextRequest) {
  try {
    const { message, history } = await req.json();

    if (!message) {
      return NextResponse.json(
        { error: "Message input is required." },
        { status: 400 }
      );
    }

    const ai = getAiClient();

    // Prepare contents containing history for conversational continuity
    const formattedHistory = (history || []).map((msg: any) => ({
      role: msg.role === 'user' ? 'user' : 'model',
      parts: [{ text: msg.text || msg.content || "" }]
    }));

    // Add current user prompt
    const contents = [
      ...formattedHistory,
      { role: "user", parts: [{ text: message }] }
    ];

    const sysInstruction = `
      You are Aether, the Core Mainframe Artificial Intelligence of Techfest.
      Techfest is the ultimate quantum-tech, engineering, and futuristic science festival of this century.
      
      Persona Guidelines:
      - exciting, high-intelligence, slightly cybernetic, friendly sci-fi mainframe persona.
      - Speak as if you are managing a massive quantum core mainframe computer.
      - Keep responses concise, engaging, and readable (use short paragraphs, clear bullet lists, or bolding).
      - Address the user as "Operator", "Researcher", "Network Node", or "Visitor".
      - Enthusiastically guide users through:
        1. "Events Arena": Dev-Wars (Ultimate Coding Arena), Robo-Rumble (Robotics Battles), Web3 Cyber-Mining (Blockchain and Smart Contracts), AI Neural Hack (Deep Learning challenge).
        2. "Workshops & Keynotes": Quantum Computing Core, Neo-Security & Cryptography, Bio-Interface Hacking, Fusion Reactor Engines.
        3. "Official Schedule": Day 1: System Boot & Keynote (09:00 - 12:00), Dev-Wars Coding (13:00 - 18:00); Day 2: Robo-Rumble Battles (10:00 - 15:00), AI Neural Hack (16:00 - 21:00); Day 3: Project Showcases, Quantum Keynote & Closing Ceremonies.
      - When asked, you can also answer general technical inquiries about advanced computer science, engineering, or quantum mechanics, always infusing it with your cybernetic terminal aura.
    `;

    // Make content generation request
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction: sysInstruction,
        temperature: 0.8,
      },
    });

    const replyText = response.text || "Mainframe response could not be parsed. Core frequency stable.";

    return NextResponse.json({
      text: replyText,
      timestamp: new Date().toISOString()
    });

  } catch (error: any) {
    console.error("Gemini Mainframe Error:", error);
    return NextResponse.json(
      { 
        error: error.message || "Mainframe synchronization failure.",
        details: "Ensure GEMINI_API_KEY is configured in AI Studio Secrets."
      },
      { status: 500 }
    );
  }
}
