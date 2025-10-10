import express from "express";
import { createScript } from "../controllers/scriptController";

export const router = express.Router();

router.post("/", createScript);
