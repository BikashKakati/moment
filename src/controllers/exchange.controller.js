import Exchange from "../models/Exchange.js";
import Letter from "../models/Letter.js";
import Reply from "../models/Reply.js";
import { checkHarmful } from "../services/ai.service.js";

export const getExchangeLetter = async (req, res) => {
  const exchange = await Exchange.findById(req.params.id);
  if (!exchange || exchange.status !== "active")
    return res.customResponse(400, "Exchange not active");

  const letter =
    exchange.letter_a_id || exchange.letter_b_id;

  const data = await Letter.findById(letter);

  res.customResponse(200, "Letter ready", data);
};

export const submitReply = async (req, res) => {
  const { text, user_id } = req.body;
  const exchange = await Exchange.findById(req.params.id);

  if (!exchange || exchange.status !== "active")
    return res.customResponse(400, "Invalid exchange");

  const result = await checkHarmful(text);

  if (result === "HARMFUL")
    return res.customResponse(403, "Reply blocked");

  const reply = await Reply.create({
    exchange_id: exchange._id,
    reply_text: text,
    user_id
  });

  res.customResponse(200, "Reply saved", reply);
};
