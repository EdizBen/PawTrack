import { Link, useLocation } from "react-router";
import { Home, Calendar, Stethoscope, Activity, UtensilsCrossed, MapPin, MessageCircle, Star, Settings, Bell, LogOut } from "lucide-react";
import { cn } from "./ui/utils";

interface DashboardSidebarProps {
  petId?: string;
}

export function DashboardSidebar({ petId }: DashboardSidebarProps) {
  const location = useLocation();
  
  const navItems = [
    { to: "/dashboard", icon: Home, label: "Evcil Hayvanlarım", exact: true },
    { to: petId ? `/pet/${petId}` : "/dashboard", icon: Activity, label: "Genel Bilgiler" },
    { to: petId ? `/asi-takvimi/${petId}` : "/dashboard", icon: Calendar, label: "Aşı Takvimi" },
    { to: petId ? `/veteriner-randevulari/${petId}` : "/dashboard", icon: Stethoscope, label: "Veteriner" },
    { to: petId ? `/aktivite/${petId}` : "/dashboard", icon: Activity, label: "Aktivite" },
    { to: petId ? `/mama-takibi/${petId}` : "/dashboard", icon: UtensilsCrossed, label: "Mama Takibi" },
    { to: petId ? `/konum/${petId}` : "/dashboard", icon: MapPin, label: "Konum İzleme" },
  ];
  
  const bottomItems = [
    { to: "/yorumlar", icon: Star, label: "Değerlendirmeler" },
    { to: "/destek", icon: MessageCircle, label: "Canlı Destek" },
    { to: "/dashboard", icon: Settings, label: "Ayarlar" },
  ];
  
  return (
    <aside className="fixed left-0 top-0 h-screen w-64 border-r border-border bg-sidebar pt-20 hidden lg:block overflow-y-auto">
      <nav className="p-4 space-y-1">
        {navItems.map((item) => {
          const isActive = item.exact 
            ? location.pathname === item.to
            : location.pathname.startsWith(item.to) && item.to !== "/dashboard";
          
          return (
            <Link
              key={item.to}
              to={item.to}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors",
                isActive
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "text-sidebar-foreground hover:bg-sidebar-accent/50"
              )}
            >
              <item.icon className="h-5 w-5" />
              {item.label}
            </Link>
          );
        })}
      </nav>
      
      <div className="border-t border-border mt-4 pt-4 p-4 space-y-1">
        {bottomItems.map((item) => {
          const isActive = location.pathname === item.to;
          
          return (
            <Link
              key={item.to}
              to={item.to}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors",
                isActive
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "text-sidebar-foreground hover:bg-sidebar-accent/50"
              )}
            >
              <item.icon className="h-5 w-5" />
              {item.label}
            </Link>
          );
        })}
        
        <button className="flex w-full items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-destructive hover:bg-destructive/10 transition-colors">
          <LogOut className="h-5 w-5" />
          Çıkış Yap
        </button>
      </div>
    </aside>
  );
}
