import express from 'express'
import { attachCustomResponse } from './middlewares/attachCustomResponse.js';
import letterRoutes from './routes/letter.routes.js';
import exchangeRoutes from './routes/exchange.routes.js';

export const momentApp = express();

momentApp.use(express.json());
momentApp.use(attachCustomResponse);


momentApp.use("/letters", letterRoutes);
momentApp.use("/exchange", exchangeRoutes);
// momentApp.use("/ai", aiRoutes);



momentApp.get("/health", (req, res)=>{
    res.customResponse(200, "the server is working fine!")
})
