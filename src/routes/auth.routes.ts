import express from "express";
import {
  register,
  login,
  refreshToken,
  logout,
} from "../controllers/auth.controller";

export const router = express.Router();

// register & login (returns access token + sets refresh token cookie)
router.post("/register", register);
router.post("/login", login);

// refresh rotates refresh token and returns new access token
router.post("/refresh", refreshToken);

// logout clears refresh token cookie and invalidates stored hash
router.post("/logout", logout);


