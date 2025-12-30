import express from "express";
import { sendLetter } from "../controllers/letter.controller.js";

const router = express.Router();

router.post("/send-letter", sendLetter);

export default router

