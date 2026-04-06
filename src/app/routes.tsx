import { createBrowserRouter } from "react-router";
import Root from "./pages/Root";
import Home from "./pages/Home";
import SignUp from "./pages/SignUp";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import PetProfile from "./pages/PetProfile";
import VaccinationSchedule from "./pages/VaccinationSchedule";
import VetAppointments from "./pages/VetAppointments";
import DailyActivity from "./pages/DailyActivity";
import FoodTracking from "./pages/FoodTracking";
import FoodRecommendations from "./pages/FoodRecommendations";
import FoodOrder from "./pages/FoodOrder";
import OrderHistory from "./pages/OrderHistory";
import MedicalHistory from "./pages/MedicalHistory";
import LiveLocation from "./pages/LiveLocation";
import Reviews from "./pages/Reviews";
import LiveSupport from "./pages/LiveSupport";
import About from "./pages/About";
import FAQ from "./pages/FAQ";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import Contact from "./pages/Contact";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "kayit-ol", Component: SignUp },
      { path: "giris-yap", Component: Login },
      { path: "dashboard", Component: Dashboard },
      { path: "pet/:petId", Component: PetProfile },
      { path: "asi-takvimi/:petId", Component: VaccinationSchedule },
      { path: "veteriner-randevulari/:petId", Component: VetAppointments },
      { path: "aktivite/:petId", Component: DailyActivity },
      { path: "mama-takibi/:petId", Component: FoodTracking },
      { path: "mama-onerileri", Component: FoodRecommendations },
      { path: "mama-siparisi/:productId", Component: FoodOrder },
      { path: "siparis-gecmisi", Component: OrderHistory },
      { path: "tibbi-gecmis/:petId", Component: MedicalHistory },
      { path: "konum/:petId", Component: LiveLocation },
      { path: "yorumlar", Component: Reviews },
      { path: "destek", Component: LiveSupport },
      { path: "hakkimizda", Component: About },
      { path: "sss", Component: FAQ },
      { path: "gizlilik", Component: PrivacyPolicy },
      { path: "iletisim", Component: Contact },
    ],
  },
], { basename: '/PawTrack/' });
