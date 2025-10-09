import { Router } from "express";
import { handleHomepage } from "./homepage.controller";

const router = Router();

router.post("/", handleHomepage);

export default router;
