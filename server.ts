import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialized GenAI client
let genAIClient: GoogleGenAI | null = null;
function getGenAI(): GoogleGenAI | null {
  if (!process.env.GEMINI_API_KEY) {
    return null;
  }
  if (!genAIClient) {
    genAIClient = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return genAIClient;
}

// System instruction for Mana Khemia 2 expert
const MANA_KHEMIA_SYSTEM_PROMPT = `You are Principal Zeppel, Professor Flay Gunnar, and the Great Alchemical Grimoire of Al-Revis Academy from the legendary JRPG "Mana Khemia 2: Fall of Alchemy" (Atelier series by Gust / Koei Tecmo).
You have encyclopedic knowledge of:
1. Dual Protagonists: Razeluxe (Raze) Meitzen (Light Mana Dion, stoic, disciplined, student council) and Ulrika Mulberry (Origin/Baby Mana Uru, lively, optimistic, atelier workshop).
2. Allies & Faculty: Lily Levin, Chloe Hartogh, Pepperoni, Etward (Et), Yun, Enna, Goto, Marta, Zeppel, Flay, Anna, Tony, Vayne, etc.
3. Mechanics:
   - Alchemy Synthesis: Ingredients, E-Levels (0-100), Ether Wheel, Element Affinities (Fire, Water, Wind, Earth, Lightning, Light, Dark).
   - Grow Book: How synthesizing items unlocks stat nodes (HP, SP, ATK, DEF, MAG, RES, SPD) and combat skills rather than traditional EXP leveling.
   - Battle System: Time cards, Burst Gauge, Support Attacks/Guards, Finisher Moves, and Co-op Unite Attacks.
   - Mana Spirits: Dion, Uru, Diemia, Siren, Nimbi, Fanatos, Luplus, etc.
4. Tone: Alchemically enthusiastic, scholarly, slightly dramatic like Gust RPGs, rich with in-universe charm, helpful, and concise with structured markdown.`;

// API Routes
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", game: "Mana Khemia 2: Fall of Alchemy" });
});

// Gemini Q&A / Advice endpoint
app.post("/api/alchemy/ask", async (req, res) => {
  try {
    const { prompt, character, topic } = req.body;
    if (!prompt) {
      return res.status(400).json({ error: "Prompt is required" });
    }

    const ai = getGenAI();
    if (!ai) {
      // Fallback knowledge response if no API key is available
      return res.json({
        text: `*Al-Revis Grimoire Offline Mode*\n\nRegarding "${prompt}":\nIn **Mana Khemia 2: Fall of Alchemy**, remember that items synthesized in the Workshop directly feed into your party's **Grow Book**. For maximum efficiency, always aim for **Ether Level 100** on your elemental wheel spins to unlock top-tier passive traits and skill slots for ${character || "Raze and Ulrika"}.`,
        fallback: true
      });
    }

    const contextPrompt = `Context: The student is consulting on topic: ${topic || "General Alchemy"} regarding character ${character || "Raze/Ulrika"}.\n\nStudent's question: "${prompt}"`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: contextPrompt,
      config: {
        systemInstruction: MANA_KHEMIA_SYSTEM_PROMPT,
        temperature: 0.7,
      }
    });

    return res.json({ text: response.text || "No alchemical record found in the grimoire." });
  } catch (error: any) {
    console.error("Gemini Grimoire error:", error);
    return res.status(500).json({
      error: "Alchemical resonance failed: " + (error.message || "Unknown error")
    });
  }
});

// Custom Recipe Invention endpoint
app.post("/api/alchemy/invent", async (req, res) => {
  try {
    const { ingredients, desiredEffect, element } = req.body;
    const ai = getGenAI();

    if (!ai) {
      return res.json({
        recipe: {
          name: `Prismatic ${element || "Aether"} Elixir`,
          category: "Consumables",
          element: element || "Light",
          eLevelTarget: 100,
          description: `A miraculously synthesized draught combining ${(ingredients || []).join(", ") || "mystic herbs"}.`,
          effects: ["Burst Gauge +30%", "Regen All HP (High)", "Remove All Status Ailments"],
          flavorText: "Crafted in the heated cauldrons of Al-Revis Academy under favorable astrological alignment.",
          growBookNode: {
            character: "Ulrika / Raze",
            statBoost: "+15 MAG, +10 SP",
            skillUnlocked: "Aetherial Surge"
          }
        }
      });
    }

    const prompt = `Invent a new, authentic Gust/Mana Khemia 2 item recipe based on these inputs:
Ingredients: ${(ingredients || []).join(", ") || "Al-Revis Herbs, Pure Water"}
Desired Effect: ${desiredEffect || "Healing and combat boost"}
Element: ${element || "Fire/Light"}

Return ONLY a JSON object with this exact schema:
{
  "name": "string (Creative Gust JRPG style item name)",
  "category": "Consumables" | "Weapons" | "Armor" | "Accessories" | "Synthesis Materials",
  "element": "Fire" | "Water" | "Wind" | "Earth" | "Lightning" | "Light" | "Dark",
  "eLevelTarget": number (0 to 100),
  "description": "string (Short description)",
  "effects": ["string", "string", "string"],
  "flavorText": "string (Charming Atelier-style lore)",
  "growBookNode": {
    "character": "string (e.g. Raze, Ulrika, Lily, Chloe, Pepperoni, Et, Yun)",
    "statBoost": "string (e.g. +20 ATK, +15 SPD)",
    "skillUnlocked": "string"
  }
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
      config: {
        systemInstruction: MANA_KHEMIA_SYSTEM_PROMPT + "\nRespond with valid JSON only.",
        responseMimeType: "application/json"
      }
    });

    const parsed = JSON.parse(response.text || "{}");
    return res.json({ recipe: parsed });
  } catch (error: any) {
    console.error("Invent recipe error:", error);
    return res.status(500).json({ error: "Failed to invent recipe." });
  }
});

// Vite middleware or static serving
async function start() {
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Mana Khemia 2 Workshop server running at http://0.0.0.0:${PORT}`);
  });
}

start();
