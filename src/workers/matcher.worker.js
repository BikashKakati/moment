import { bootstrap } from "../bootstrap.js";
import { tryMatchEmotion } from "../services/match.service.js";

const EMOTIONS = [
  "anger","grief","heartbreak","loneliness",
  "fear","regret","confusion","hope"
];

await bootstrap();
setInterval(async () => {
  for (const emotion of EMOTIONS) {
    await tryMatchEmotion(emotion);
  }
}, 3000);
