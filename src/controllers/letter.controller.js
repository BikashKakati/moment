import Letter from "../models/Letter.js";
import { analyzeEmotion } from "../services/ai.service.js";
import { pushToMatchQueue } from "../services/match.service.js";

export const sendLetter = async (req, res) => {
  const { letter_text, user_id } = req.body;
  console.log(letter_text);
  console.log(user_id);

  const letter = await Letter.create({ user_id, letter_text });

  const emotionData = await analyzeEmotion(letter_text);

  letter.associated_emotion = emotionData;
  await letter.save();

  await pushToMatchQueue(emotionData.emotion, user_id, letter._id);

  res.customResponse(201, "Letter submitted", { letter_id: letter._id });
};
