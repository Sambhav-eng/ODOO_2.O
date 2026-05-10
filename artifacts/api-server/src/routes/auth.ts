import { Router } from "express";
import bcrypt from "bcryptjs";
import { User } from "../models/User";
import { signToken } from "../middlewares/auth";
import { isConnected } from "../lib/db";

const router = Router();

router.post("/register", async (req, res) => {
  if (!isConnected()) {
    res.status(503).json({ error: "Database not available" });
    return;
  }

  const { name, email, password } = req.body as {
    name?: string;
    email?: string;
    password?: string;
  };

  if (!name || !email || !password) {
    res.status(400).json({ error: "name, email, and password are required" });
    return;
  }

  if (password.length < 6) {
    res.status(400).json({ error: "Password must be at least 6 characters" });
    return;
  }

  try {
    const existing = await User.findOne({ email: email.toLowerCase() });
    if (existing) {
      res.status(409).json({ error: "An account with this email already exists" });
      return;
    }

    const passwordHash = await bcrypt.hash(password, 12);
    const user = await User.create({ name, email, passwordHash });

    const token = signToken({ userId: user._id.toString(), email: user.email });

    res.status(201).json({
      token,
      user: { id: user._id.toString(), name: user.name, email: user.email },
    });
  } catch (err) {
    req.log.error({ err }, "Register failed");
    res.status(500).json({ error: "Registration failed" });
  }
});

router.post("/login", async (req, res) => {
  if (!isConnected()) {
    res.status(503).json({ error: "Database not available" });
    return;
  }

  const { email, password } = req.body as { email?: string; password?: string };

  if (!email || !password) {
    res.status(400).json({ error: "email and password are required" });
    return;
  }

  try {
    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      res.status(401).json({ error: "Invalid credentials" });
      return;
    }

    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) {
      res.status(401).json({ error: "Invalid credentials" });
      return;
    }

    const token = signToken({ userId: user._id.toString(), email: user.email });

    res.json({
      token,
      user: { id: user._id.toString(), name: user.name, email: user.email },
    });
  } catch (err) {
    req.log.error({ err }, "Login failed");
    res.status(500).json({ error: "Login failed" });
  }
});

router.get("/me", async (req, res) => {
  if (!isConnected()) {
    res.status(503).json({ error: "Database not available" });
    return;
  }

  const header = req.headers.authorization;
  if (!header?.startsWith("Bearer ")) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }

  try {
    const { requireAuth } = await import("../middlewares/auth");
    // Manually verify inline
    const jwt = await import("jsonwebtoken");
    const token = header.slice(7);
    const secret = process.env["JWT_SECRET"] ?? process.env["SESSION_SECRET"] ?? "";
    const payload = jwt.default.verify(token, secret) as { userId: string };
    const user = await User.findById(payload.userId).select("-passwordHash");
    if (!user) { res.status(404).json({ error: "User not found" }); return; }
    res.json({ user: { id: user._id.toString(), name: user.name, email: user.email } });
  } catch {
    res.status(401).json({ error: "Invalid token" });
  }
});

export default router;
