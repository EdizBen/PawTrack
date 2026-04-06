import { Link } from "react-router";
import { Bell, Settings, User } from "lucide-react";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { PawPrint } from "lucide-react";

export function DashboardNav() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-card h-20">
      <div className="flex h-full items-center justify-between px-5 lg:pl-72 lg:pr-20">
        <Link to="/dashboard" className="flex items-center gap-2 lg:hidden">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary">
            <PawPrint className="h-6 w-6 text-primary-foreground" />
          </div>
          <span className="text-2xl font-bold text-primary">PawTrack</span>
        </Link>
        
        <div className="hidden lg:block">
          <h2 className="font-semibold text-foreground">Hoş Geldiniz! 👋</h2>
        </div>
        
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" className="relative rounded-xl">
            <Bell className="h-5 w-5" />
            <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-accent"></span>
          </Button>
          
          <Button variant="ghost" size="icon" className="rounded-xl">
            <Settings className="h-5 w-5" />
          </Button>
          
          <Avatar className="h-10 w-10">
            <AvatarImage src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop" />
            <AvatarFallback>AY</AvatarFallback>
          </Avatar>
        </div>
      </div>
    </nav>
  );
}
