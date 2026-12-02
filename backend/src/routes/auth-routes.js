import express from "express";
import { register, login, me } from "../controllers/auth-controller.js";
import { authenticate } from "../middleware/auth.js";

const router = express.Router();

// Kayıt ve Giriş rotaları (Herkkese açık)
router.post("/register", register);
router.post("/login", login);

// Korumalı rota: Önce auth middleware çalışır, sonra me fonksiyonu
router.get("/me", authenticate, me);

export default router;