import { Link, useLocation } from "react-router";
import { Button } from "./ui/button";
import { PawPrint } from "lucide-react";

export function Navigation() {
  const location = useLocation();
  
  return (
    <nav className="border-b border-border bg-card">
      <div className="mx-auto px-5 lg:px-20">
        <div className="flex h-20 items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary">
              <PawPrint className="h-6 w-6 text-primary-foreground" />
            </div>
            <span className="text-2xl font-bold text-primary">PawTrack</span>
          </Link>
          
          <div className="hidden items-center gap-8 md:flex">
            <Link 
              to="/#ozellikler" 
              className="text-sm font-medium text-foreground hover:text-primary transition-colors"
            >
              Özellikler
            </Link>
            <Link 
              to="/#fiyatlandirma" 
              className="text-sm font-medium text-foreground hover:text-primary transition-colors"
            >
              Fiyatlandırma
            </Link>
            <Link 
              to="/hakkimizda" 
              className="text-sm font-medium text-foreground hover:text-primary transition-colors"
            >
              Hakkımızda
            </Link>
          </div>
          
          <div className="flex items-center gap-3">
            <Button variant="ghost" asChild>
              <Link to="/giris-yap">Giriş Yap</Link>
            </Button>
            <Button asChild className="rounded-xl">
              <Link to="/kayit-ol">Kayıt Ol</Link>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}
