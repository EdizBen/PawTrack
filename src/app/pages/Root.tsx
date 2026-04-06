import { Outlet, useLocation } from "react-router";
import { Navigation } from "../components/Navigation";
import { Footer } from "../components/Footer";
import { DashboardNav } from "../components/DashboardNav";
import { DashboardSidebar } from "../components/DashboardSidebar";

export default function Root() {
  const location = useLocation();
  
  // Determine if we're in dashboard mode
  const isDashboard = location.pathname.startsWith("/dashboard") || 
                      location.pathname.startsWith("/pet/") ||
                      location.pathname.startsWith("/asi-takvimi/") ||
                      location.pathname.startsWith("/veteriner-randevulari/") ||
                      location.pathname.startsWith("/aktivite/") ||
                      location.pathname.startsWith("/mama-takibi/") ||
                      location.pathname.startsWith("/mama-onerileri") ||
                      location.pathname.startsWith("/mama-siparisi/") ||
                      location.pathname.startsWith("/siparis-gecmisi") ||
                      location.pathname.startsWith("/tibbi-gecmis/") ||
                      location.pathname.startsWith("/konum/") ||
                      location.pathname.startsWith("/yorumlar") ||
                      location.pathname.startsWith("/destek");
  
  const publicPages = ["/", "/kayit-ol", "/giris-yap", "/hakkimizda", "/sss", "/gizlilik", "/iletisim"];
  const isPublicPage = publicPages.includes(location.pathname);
  
  // Extract petId from URL if it exists
  const petIdMatch = location.pathname.match(/\/(pet|asi-takvimi|veteriner-randevulari|aktivite|mama-takibi|tibbi-gecmis|konum)\/([^/]+)/);
  const petId = petIdMatch ? petIdMatch[2] : undefined;
  
  if (isDashboard) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <DashboardNav />
        <DashboardSidebar petId={petId} />
        <main className="flex-1 pt-20 lg:pl-64">
          <Outlet />
        </main>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-background flex flex-col">
      {isPublicPage && <Navigation />}
      <main className="flex-1">
        <Outlet />
      </main>
      {isPublicPage && <Footer />}
    </div>
  );
}
