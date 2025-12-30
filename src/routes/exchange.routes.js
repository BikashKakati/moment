import express from "express";
import {
  getExchangeLetter,
  submitReply
} from "../controllers/exchange.controller.js";

const router = express.Router();

router.get("/:id/letter", getExchangeLetter);
router.post("/:id/reply", submitReply);

export default router;
