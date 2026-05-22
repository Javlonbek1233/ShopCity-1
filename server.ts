import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

// Load environmental variables
dotenv.config();

// Standard lazy initialization of GoogleGenAI to ensure zero crashes
let aiInstance: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiInstance) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      console.warn('Warning: GEMINI_API_KEY environment variable is not defined.');
    }
    aiInstance = new GoogleGenAI({
      apiKey: key || 'MOCK_KEY_FALLBACK',
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiInstance;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Use JSON middleware for post body parsing
  app.use(express.json());

  // Ground-truth directory context to inject in system instructions for accurate local suggestions!
  const mallContextPrompt = `
You are the futuristic AI Shopping Assistant of "ShopCity", a highly curated high-end smart luxury shopping mall.
Here is the official map and store directory containing real boutique entities that reside in our system. You MUST answer queries using ONLY these real boutiques:

1. LEVEL 1: Luxury Fashion & High Cosmetics
 - Gucci Atelier (id: gucci): Exquisite Italian bags, leather wear, sneakers. Floor 1. Has active offer: "15% off with code GUCCI-SMART-15". Fits elegant/classic/hype styles.
 - Prada Linea (id: prada): Futuristic techwear, nylon gear, minimalist luxury coats. Floor 1. Fits minimalist/modernist styles.
 - Rolex Chronos (id: rolex): Iconic luxury watches, sports chronometers, diamond-set models. Floor 1. Has active offer: "Oystersteel winder gift with ROLEX-ZEIT-GENESIS".
 - Chanel Beauty & Fine Arts (id: chanel): Signature perfumes, prestige moisturizers, luxury makeup. Floor 1.
 - Dyson Home Ecosystem (id: dyson): Air styling, digital purifiers, smart blowdriers. Floor 1.

2. LEVEL 2: Tech, Beauty & Interactive Entertainment
 - Apple Genesis Lab (id: apple): iPhones, iPads, and the new Apple Vision Pro Spatial goggles. Floor 2. Has active offer: "Apple Vision Pack 25% with code APPLE-VISION-25".
 - Sony Matrix Zone (id: sony): PS5 gaming consoles, dual noise headphones, television home-cinemas. Floor 2. Has offer: "$100 discount on bundles with SONY-VR-BUNDLE".
 - Sephora Smart Glow (id: sephora): Advanced skin analyzer, custom serum blending, luxury cosmetics. Floor 2.
 - Lego Matrix World (id: lego): Educational kits, mechanical brick assemblies, custom robotics. Floor 2.
 - Cyber Arcade & VR (id: cyber_arcade): Immersive flying pods, full retro shooter racks, VR battle stations. Floor 2.

3. LEVEL 3: Food Court & Smart Dining Space
 - Sushi Zen & SAKE Gate (id: sushi_zen): Premium Wagyu nigiri, Golden Dragon rolls, green matcha cake. Floor 3. Has offer: "BOGO on Nigiri plates: SUSHI-ZEN-ABURI".
 - The Burger Molecular Lab (id: burger_lab): Truffle volcano burgers, nitrogen-cooled milkshakes, test-tube fries. Floor 3.
 - Taco Galaxy & Tequila Bar (id: taco_galaxy): Birria slow-cooked meat broth tacos, frozen blue margaritas. Floor 3.
 - Aurora Espresso Station (id: espresso_bar): Lavender flat whites, croffle selections, shimmering almonds. Floor 3.

Amenities list: West Grand Atrium (near Gucci), East Grand Plaza (near Dyson), West Elevators (Floor 1 & 2), East Glass Lift (Floor 1 & 2), Ground level parking corridors.

When users ask for directory lookups, where to eat, fashion matches, or mall coordinates, be incredibly helpful, futuristic, and luxurious. Refer back to these actual store codes when offering directions (e.g. "To get to Apple Lab, take the West Elevator to Floor 2..."). Keep responses engaging and elegant.
`;

  // API Route: AI Assistant chat
  app.post('/api/chat', async (req, res) => {
    try {
      const { text, history } = req.body;
      if (!text) {
        return res.status(400).json({ error: 'Missing input text.' });
      }

      if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === 'MY_GEMINI_API_KEY') {
        // Fallback: Smart local response simulation for seamless preview when API Key is missing!
        const promptLower = text.toLowerCase();
        let fallbackReply = "Welcome to ShopCity Assistance! I am currently running on standard emergency systems. ";
        
        if (promptLower.includes('food') || promptLower.includes('eat') || promptLower.includes('sushi') || promptLower.includes('burger')) {
          fallbackReply += "For dining, I highly recommend our Level 3 Food Court! You can visit 'The Burger Molecular Lab' for nitrogen milkshakes, or 'Sushi Zen' for signature Dragon Rolls with a BOGO offer (Code: SUSHI-ZEN-ABURI).";
        } else if (promptLower.includes('gucci') || promptLower.includes('fashion') || promptLower.includes('clothe') || promptLower.includes('bag')) {
          fallbackReply += "For premium fashion trends, please head to Level 1! You can find Gucci Atelier (featuring 15% off with code: GUCCI-SMART-15) and Prada Linea showing minimalist luxury collections.";
        } else if (promptLower.includes('tech') || promptLower.includes('apple') || promptLower.includes('playstation') || promptLower.includes('sony')) {
          fallbackReply += "Our technology hub resides on Floor 2! You can test spatial computing at Apple Genesis Lab (Claim code APPLE-VISION-25 for accessories) and experience immersive simulators at Sony Matrix Zone.";
        } else if (promptLower.includes('parking')) {
          fallbackReply += "Sensory parking slots can be found on Levels P1 and P2. Level P1 includes high-speed EV chargers in Zones A & C (Slots A1, A2, and C4). Use our Interactive Parking Map to save and find your spot!";
        } else {
          fallbackReply += "I am ready to guide you around ShopCity. Feel free to browse boutiques on Floor 1, tech exhibits on Floor 2, or premium foods on Floor 3. Once you configure your GEMINI_API_KEY in the Secrets panel, I will gain full neural language capabilities to model custom recommendations!";
        }
        return res.json({ responseText: fallbackReply });
      }

      const client = getGeminiClient();

      // Convert history to proper model content structure
      const formattedContents = [
        {
          role: 'user',
          parts: [{ text: "Introduce yourself briefly and prepare to guide me." }]
        },
        {
          role: 'model',
          parts: [{ text: "Greetings, valued Guest. I am the ShopCity Smart Neural Assistant, ready to orchestrate your luxury experience." }]
        }
      ];

      if (history && Array.isArray(history)) {
        history.forEach((msg: any) => {
          formattedContents.push({
            role: msg.sender === 'user' ? 'user' : 'model',
            parts: [{ text: msg.text }]
          });
        });
      }

      // Add the final user message
      formattedContents.push({
        role: 'user',
        parts: [{ text: text }]
      });

      // Call Gemini using generative SDK
      const response = await client.models.generateContent({
        model: 'gemini-3.5-flash',
        contents: formattedContents.map(c => ({
          role: c.role,
          parts: [{ text: c.parts[0].text }]
        })),
        config: {
          systemInstruction: mallContextPrompt,
          temperature: 0.75,
        }
      });

      res.json({ responseText: response.text || "My neural systems did not provide a coherent reply. How may I assist you otherwise?" });
    } catch (error: any) {
      console.error('Error generating chat content:', error);
      res.status(500).json({ error: error.message || 'Internal AI Server Error.' });
    }
  });

  // API Route: AI Fashion recommendations engine with personalized catalog profiling
  app.post('/api/fashion', async (req, res) => {
    try {
      const { style, colors, occasion, budget } = req.body;
      
      const prompt = `Provide a hyper-stylized premium fashion style audit matching these custom inputs:
- Primary Vibe Interest: ${style || 'Luxury Modern'}
- Preferred Color Scheme: ${colors || 'Monochromatic & Cosmic'}
- Occasion Profile: ${occasion || 'Couture Social Gathering'}
- Luxury Budget Tolerance: ${budget || 'Ultra Elite'}

Create a complete recommended outfit summary, styling guidelines, and point them exactly to either:
1. Gucci Atelier (Floor 1) for outstanding bags, shoes, and luxury accessories.
2. Prada Linea (Floor 1) representing minimalist technical wear and sleek outerwear design.
3. Chanel Beauty (Floor 1) for ideal finishes and cosmetic balance.
4. Rolex Chronos (Floor 1) to tie the styling with a mechanical timepiece.

Return JSON response with the following format:
{
  "outfitName": "Title of the styling profile",
  "stylingAdvice": "Detailed aesthetic advice regarding textures and matching",
  "footwearBags": "Recommended shoes and custom bags pairing",
  "accessories": "Watch, jewelry, or scents recommended",
  "storesToVisit": ["List matching store IDs (e.g., gucci, prada, chanel, rolex)"]
}`;

      if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === 'MY_GEMINI_API_KEY') {
        // Fallback fashion JSON
        const fallbackJSON = {
          outfitName: `Futuristic ${style || 'Metropolitan Avant-Garde'} Ensemble`,
          stylingAdvice: `Emphasize high-contrast layering with sleek fabrics styled in ${colors || 'Midnight Silver'}. A structured drape helps match the premium ambiance of ShopCity's corridors.`,
          footwearBags: `Prada modern tech nylon shoulder pack paired with clean white Gucci Re-Web high-top leather sneakers.`,
          accessories: `A Rolex Green Cerachrom bezel chronometer and Chanel Signature No. 5 scent to balance the profile.`,
          storesToVisit: ['gucci', 'prada', 'rolex']
        };
        return res.json(fallbackJSON);
      }

      const client = getGeminiClient();
      const response = await client.models.generateContent({
        model: 'gemini-3.5-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          temperature: 0.8,
        }
      });

      try {
        const parsed = JSON.parse(response.text || '{}');
        res.json(parsed);
      } catch (parseErr) {
        console.warn('Failed parsing output into JSON. Sending text fallback.');
        res.json({
          outfitName: "Interactive Aurora Classic",
          stylingAdvice: response.text || "Wear structured luxury jackets and balance with monochrome active details.",
          footwearBags: "Gucci Leather Sneakers and Prada Nylon Bag",
          accessories: "Rolex Daytona and Chanel No 5 Fragrance",
          storesToVisit: ['gucci', 'prada', 'rolex', 'chanel']
        });
      }
    } catch (error: any) {
      console.error('Error generating fashion recommendations:', error);
      res.status(500).json({ error: 'Internal Stylist Server Error.' });
    }
  });

  // API Route: Live Crowd Estimator
  app.get('/api/crowd-analytics', (req, res) => {
    // Generate dynamic values representing simulated IoT crowd sensors inside mall
    res.json({
      timestamp: new Date().toISOString(),
      activeGuests: Math.floor(1300 + Math.random() * 400),
      parkingOccupancyP1: 82,
      parkingOccupancyP2: 44,
      busiestStore: 'apple',
      busiestZone: 'Luxury Galleria (West Level 1)',
      hourlyForecast: [
        { hour: '10 AM', count: 350 },
        { hour: '12 PM', count: 890 },
        { hour: '2 PM', count: 1220 },
        { hour: '4 PM', count: 1450 },
        { hour: '6 PM', count: 1680 },
        { hour: '8 PM', count: 1100 },
        { hour: '10 PM', count: 420 }
      ],
      storeQueueTimes: {
        apple: 12,
        gucci: 6,
        sony: 8,
        sephora: 4,
        burger_lab: 25,
        sushi_zen: 15
      }
    });
  });

  // Vite development server / static assets setup
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[ShopCity Server] Running on http://localhost:${PORT}`);
  });
}

startServer();
