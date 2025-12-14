import express from "express";
import { createScript,getUserScripts,updateScript,deleteScript } from "../controllers/scriptController";
export const router = express.Router();

router.post("/", createScript);
router.get("/", getUserScripts);
router.put("/:scriptId", updateScript);
router.delete("/:scriptId", deleteScript);