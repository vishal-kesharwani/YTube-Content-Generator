import express from "express";
import cors from "cors";
import homepageRoutes from "./modules/homepage/homepage.routes";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/homepage", homepageRoutes);

app.get("/", (_, res) => res.send("CreatorAI Backend is running 🚀"));

export default app;
