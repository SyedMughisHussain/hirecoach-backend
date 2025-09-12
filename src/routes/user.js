import { Router } from "express";

import {
  registerUser,
  getLoginUser,
  loginUser,
  logoutUser,
} from "../controllers/user.js";

import { verifyToken } from "../middlewares/auth.js";


const router = Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/logout", logoutUser);
router.get("/me", verifyToken, getLoginUser);

export default router;
