import axios from "axios";

const OLLAMA_URL = "http://localhost:11434/api/generate";

export const analyzeEmotion = async (text) => {
  const prompt = `
You are an emotion classifier.
Classify the dominant emotion of the following letter into:
[anger, grief, heartbreak, loneliness, fear, regret, confusion, hope]
Also estimate intensity from 1 to 10.
Return JSON only like:
{"emotion":"...", "intensity":5}

Letter:
${text}
`;

  const response = await axios.post(OLLAMA_URL, {
    model: "gemma:2b",
    prompt,
    stream: false
  });

  return JSON.parse(response.data.response);
};


export const checkHarmful = async (text) => {
  const prompt = `
Detect emotional harm, mockery, invalidation, sarcasm, cruelty.
Return only: SAFE or HARMFUL

Text:
${text}
`;

  const response = await axios.post(OLLAMA_URL, {
    model: "gemma:2b",
    prompt,
    stream: false
  });

  return response.data.response.trim();
};
