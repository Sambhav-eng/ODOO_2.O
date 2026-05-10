import { Routes, Route, Navigate } from "react-router-dom";
import { PrivateRoute } from "./PrivateRoute";
import { LoginPage } from "@/pages/auth/LoginPage";
import { SignupPage } from "@/pages/auth/SignupPage";
import { DashboardPage } from "@/pages/dashboard/DashboardPage";
import { TripsPage } from "@/pages/trips/TripsPage";
import { TripFormPage } from "@/pages/trips/TripFormPage";
import { ItineraryPage } from "@/pages/itinerary/ItineraryPage";
import { BudgetPage } from "@/pages/budget/BudgetPage";
import { ChecklistPage } from "@/pages/checklist/ChecklistPage";
import { NotesPage } from "@/pages/notes/NotesPage";
import { CommunityPage } from "@/pages/community/CommunityPage";
import { ProfilePage } from "@/pages/profile/ProfilePage";
import { AdminPage } from "@/pages/admin/AdminPage";
import { PublicSharePage } from "@/pages/share/PublicSharePage";
import { AIPlannerPage } from "@/pages/ai/AIPlannerPage";
import { AppLayout } from "@/layouts/AppLayout";
import { AuthLayout } from "@/layouts/AuthLayout";

export function AppRouter() {
  return (
    <Routes>
      {/* Public routes */}
      <Route path="/share/:id" element={<PublicSharePage />} />

      {/* Auth routes */}
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
      </Route>

      {/* Protected app routes */}
      <Route element={<PrivateRoute />}>
        <Route element={<AppLayout />}>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/trips" element={<TripsPage />} />
          <Route path="/trips/new" element={<TripFormPage />} />
          <Route path="/trips/:id/itinerary" element={<ItineraryPage />} />
          <Route path="/trips/:id/budget" element={<BudgetPage />} />
          <Route path="/trips/:id/checklist" element={<ChecklistPage />} />
          <Route path="/trips/:id/notes" element={<NotesPage />} />
          <Route path="/community" element={<CommunityPage />} />
          <Route path="/ai-planner" element={<AIPlannerPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/admin" element={<AdminPage />} />
        </Route>
      </Route>
    </Routes>
  );
}
