import { bootstrap } from "../bootstrap.js";
import { processDeliveryQueue } from "../services/delivery.service.js";

await bootstrap();
setInterval(async () => {
  await processDeliveryQueue();
}, 2000);
