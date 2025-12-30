import Exchange from "../models/Exchange.js";
import { redis } from "../config/redis.js";

export const processDeliveryQueue = async () => {
  const now = Date.now();

  const exchanges = await redis.zRangeByScore("delivery_queue", 0, now);

  for (const exchangeId of exchanges) {
    const exchange = await Exchange.findById(exchangeId);
    if (!exchange || exchange.status !== "waiting") continue;

    exchange.status = "active";
    await exchange.save();

    await redis.zRem("delivery_queue", exchangeId);

    console.log("Exchange activated:", exchangeId);

    // later: websocket notify
  }
};
