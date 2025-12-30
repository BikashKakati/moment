import express from "express";
import { sendLetter } from "../controllers/letter.controllers";

export const letterRoutes = express.Router();

letterRoutes.post("/send-letter", sendLetter);

