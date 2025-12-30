import Exchange from "../models/Exchange.js";
import { redis } from "../config/redis.js";

export const pushToMatchQueue = async (emotion, user_id, letter_id) => {
  const key = `match:${emotion}`;
  await redis.lPush(key, JSON.stringify({ user_id, letter_id }));
};

export const tryMatchEmotion = async (emotion) => {
  const key = `match:${emotion}`;

  const count = await redis.lLen(key);
  if (count < 2) return;

  const userA = JSON.parse(await redis.rPop(key));
  const userB = JSON.parse(await redis.rPop(key));

  const exchange = await Exchange.create({
    letter_a_id: userA.letter_id,
    letter_b_id: userB.letter_id
  });

  const deliverAt = Date.now() + 15 * 60 * 1000;

  await redis.zAdd("delivery_queue", [{
    score: deliverAt,
    value: exchange._id.toString()
  }]);

  console.log("Exchange created:", exchange._id);
};
