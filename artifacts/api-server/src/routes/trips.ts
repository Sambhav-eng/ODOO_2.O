import { Router } from "express";
import { Trip, type TripStatus } from "../models/Trip";
import { requireAuth } from "../middlewares/auth";
import { isConnected } from "../lib/db";
import mongoose from "mongoose";

const router = Router();

router.use(requireAuth);

router.get("/", async (req, res) => {
  if (!isConnected()) {
    res.status(503).json({ error: "Database not available" });
    return;
  }
  try {
    const trips = await Trip.find({ userId: req.auth!.userId }).sort({ createdAt: -1 });
    res.json({ trips: trips.map(toClient) });
  } catch (err) {
    req.log.error({ err }, "Failed to fetch trips");
    res.status(500).json({ error: "Failed to fetch trips" });
  }
});

router.post("/", async (req, res) => {
  if (!isConnected()) {
    res.status(503).json({ error: "Database not available" });
    return;
  }
  const { title, destination, startDate, endDate, budget, status, coverGradient, coverColor } = req.body as {
    title?: string;
    destination?: string;
    startDate?: string;
    endDate?: string;
    budget?: number;
    status?: TripStatus;
    coverGradient?: string;
    coverColor?: string;
  };

  if (!title || !destination) {
    res.status(400).json({ error: "title and destination are required" });
    return;
  }

  try {
    const trip = await Trip.create({
      userId: req.auth!.userId,
      title,
      destination,
      startDate: startDate ?? "",
      endDate: endDate ?? "",
      budget: budget ?? 0,
      spent: 0,
      status: status ?? "Upcoming",
      coverGradient: coverGradient ?? "linear-gradient(135deg, #8B5CF6, #6D28D9)",
      coverColor: coverColor ?? "#8B5CF6",
    });
    res.status(201).json({ trip: toClient(trip) });
  } catch (err) {
    req.log.error({ err }, "Failed to create trip");
    res.status(500).json({ error: "Failed to create trip" });
  }
});

router.get("/:id", async (req, res) => {
  if (!isConnected()) {
    res.status(503).json({ error: "Database not available" });
    return;
  }
  if (!mongoose.isValidObjectId(req.params.id)) {
    res.status(400).json({ error: "Invalid trip ID" });
    return;
  }
  try {
    const trip = await Trip.findOne({ _id: req.params.id, userId: req.auth!.userId });
    if (!trip) { res.status(404).json({ error: "Trip not found" }); return; }
    res.json({ trip: toClient(trip) });
  } catch (err) {
    req.log.error({ err }, "Failed to fetch trip");
    res.status(500).json({ error: "Failed to fetch trip" });
  }
});

router.put("/:id", async (req, res) => {
  if (!isConnected()) {
    res.status(503).json({ error: "Database not available" });
    return;
  }
  if (!mongoose.isValidObjectId(req.params.id)) {
    res.status(400).json({ error: "Invalid trip ID" });
    return;
  }
  const allowed = ["title", "destination", "startDate", "endDate", "budget", "spent", "status", "coverGradient", "coverColor"] as const;
  const update: Partial<Record<typeof allowed[number], unknown>> = {};
  for (const key of allowed) {
    if (req.body[key] !== undefined) update[key] = req.body[key];
  }

  try {
    const trip = await Trip.findOneAndUpdate(
      { _id: req.params.id, userId: req.auth!.userId },
      { $set: update },
      { new: true, runValidators: true },
    );
    if (!trip) { res.status(404).json({ error: "Trip not found" }); return; }
    res.json({ trip: toClient(trip) });
  } catch (err) {
    req.log.error({ err }, "Failed to update trip");
    res.status(500).json({ error: "Failed to update trip" });
  }
});

router.delete("/:id", async (req, res) => {
  if (!isConnected()) {
    res.status(503).json({ error: "Database not available" });
    return;
  }
  if (!mongoose.isValidObjectId(req.params.id)) {
    res.status(400).json({ error: "Invalid trip ID" });
    return;
  }
  try {
    const trip = await Trip.findOneAndDelete({ _id: req.params.id, userId: req.auth!.userId });
    if (!trip) { res.status(404).json({ error: "Trip not found" }); return; }
    res.status(204).send();
  } catch (err) {
    req.log.error({ err }, "Failed to delete trip");
    res.status(500).json({ error: "Failed to delete trip" });
  }
});

function toClient(trip: InstanceType<typeof Trip>) {
  return {
    id: trip._id.toString(),
    title: trip.title,
    destination: trip.destination,
    startDate: trip.startDate,
    endDate: trip.endDate,
    status: trip.status,
    budget: trip.budget,
    spent: trip.spent,
    coverGradient: trip.coverGradient,
    coverColor: trip.coverColor,
    createdAt: trip.createdAt,
  };
}

export default router;
