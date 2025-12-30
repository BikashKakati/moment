import { tryMatchEmotion } from "../services/match.services.js";

const EMOTIONS = [
  "anger","grief","heartbreak","loneliness",
  "fear","regret","confusion","hope"
];

setInterval(async () => {
  for (const emotion of EMOTIONS) {
    await tryMatchEmotion(emotion);
  }
}, 3000);
