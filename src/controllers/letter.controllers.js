import Letter from "../models/Letter.js";
import { analyzeEmotion } from "../services/ai.services.js";
import { pushToMatchQueue } from "../services/match.services.js";

export const sendLetter = async (req, res) => {
  const { letter_text, user_id } = req.body;

  const letter = await Letter.create({ user_id, letter_text });

  const emotionData = await analyzeEmotion(letter_text);

  letter.associated_emotion = emotionData;
  await letter.save();

  await pushToMatchQueue(emotionData.emotion, user_id, letter._id);

  res.customResponse(201, "Letter submitted", { letter_id: letter._id });
};
