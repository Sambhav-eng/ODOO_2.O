import { useState, useEffect, useCallback } from "react";
import { MOCK_TRIPS } from "../mock/trips";
import { api, type ApiTrip } from "@/lib/api";

export type Trip = {
  id: string;
  title: string;
  destination: string;
  coverGradient: string;
  startDate: string;
  endDate: string;
  status: "Upcoming" | "Past" | "Draft";
  budget: number;
  spent: number;
  coverColor: string;
};

const GRADIENTS = [
  "linear-gradient(135deg, #8B5CF6, #EC4899)",
  "linear-gradient(135deg, #3B82F6, #8B5CF6)",
  "linear-gradient(135deg, #10B981, #3B82F6)",
  "linear-gradient(135deg, #F59E0B, #EF4444)",
  "linear-gradient(135deg, #EC4899, #F43F5E)",
];

function randomGradient() {
  return GRADIENTS[Math.floor(Math.random() * GRADIENTS.length)];
}

function apiTripToTrip(t: ApiTrip): Trip {
  return {
    id: t.id,
    title: t.title,
    destination: t.destination,
    startDate: t.startDate,
    endDate: t.endDate,
    status: t.status,
    budget: t.budget,
    spent: t.spent,
    coverGradient: t.coverGradient || randomGradient(),
    coverColor: t.coverColor || "#8B5CF6",
  };
}

export function useTrips() {
  const [trips, setTrips] = useState<Trip[]>(MOCK_TRIPS);
  const [loading, setLoading] = useState(false);
  const [apiAvailable, setApiAvailable] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const token = api.token.get();
    if (!token) return;

    setLoading(true);
    api.trips
      .list()
      .then(({ trips: apiTrips }) => {
        if (cancelled) return;
        setApiAvailable(true);
        if (apiTrips.length > 0) {
          setTrips(apiTrips.map(apiTripToTrip));
        }
      })
      .catch(() => {
        // API down — keep mock data
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const addTrip = useCallback(
    async (data: Omit<Trip, "id">) => {
      const gradient = data.coverGradient || randomGradient();

      if (apiAvailable && api.token.get()) {
        try {
          const { trip } = await api.trips.create({
            title: data.title,
            destination: data.destination,
            startDate: data.startDate,
            endDate: data.endDate,
            status: data.status,
            budget: data.budget,
            coverGradient: gradient,
            coverColor: data.coverColor || "#8B5CF6",
          });
          setTrips((prev) => [apiTripToTrip(trip), ...prev]);
          return;
        } catch {
          // fall through to local
        }
      }

      const localTrip: Trip = {
        ...data,
        id: `local-${Date.now()}`,
        coverGradient: gradient,
      };
      setTrips((prev) => [localTrip, ...prev]);
    },
    [apiAvailable],
  );

  const updateTrip = useCallback(
    async (id: string, updates: Partial<Trip>) => {
      if (apiAvailable && api.token.get() && !id.startsWith("local-")) {
        try {
          const { trip } = await api.trips.update(id, updates);
          setTrips((prev) =>
            prev.map((t) => (t.id === id ? apiTripToTrip(trip) : t)),
          );
          return;
        } catch {
          // fall through
        }
      }
      setTrips((prev) =>
        prev.map((t) => (t.id === id ? { ...t, ...updates } : t)),
      );
    },
    [apiAvailable],
  );

  const deleteTrip = useCallback(
    async (id: string) => {
      if (apiAvailable && api.token.get() && !id.startsWith("local-")) {
        try {
          await api.trips.delete(id);
        } catch {
          // fall through
        }
      }
      setTrips((prev) => prev.filter((t) => t.id !== id));
    },
    [apiAvailable],
  );

  return { trips, loading, addTrip, updateTrip, deleteTrip };
}
