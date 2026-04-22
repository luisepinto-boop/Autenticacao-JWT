import { Router } from "express";
import { login } from "./controllers/authController";
import { authMiddleware } from "./middleware/auth";

const router = Router();

router.post("/login", login);

router.get("/private", authMiddleware, (req, res) => {
  return res.json({ message: "Rota protegida acessada com sucesso!" });
});

export default router;