import { Link } from "react-router";
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin, PawPrint } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border bg-card mt-auto">
      <div className="mx-auto px-5 lg:px-20 py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary">
                <PawPrint className="h-6 w-6 text-primary-foreground" />
              </div>
              <span className="text-2xl font-bold text-primary">PawTrack</span>
            </Link>
            <p className="text-sm text-muted-foreground mb-4">
              Tüylü dostlarınızın sağlığını ve mutluluğunu takip edin.
            </p>
            <div className="flex gap-3">
              <a href="#" className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground transition-colors">
                <Facebook className="h-4 w-4" />
              </a>
              <a href="#" className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground transition-colors">
                <Twitter className="h-4 w-4" />
              </a>
              <a href="#" className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground transition-colors">
                <Instagram className="h-4 w-4" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Ürün</h4>
            <ul className="space-y-2">
              <li><Link to="/#ozellikler" className="text-sm text-muted-foreground hover:text-primary transition-colors">Özellikler</Link></li>
              <li><Link to="/#fiyatlandirma" className="text-sm text-muted-foreground hover:text-primary transition-colors">Fiyatlandırma</Link></li>
              <li><Link to="/yorumlar" className="text-sm text-muted-foreground hover:text-primary transition-colors">Yorumlar</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Şirket</h4>
            <ul className="space-y-2">
              <li><Link to="/hakkimizda" className="text-sm text-muted-foreground hover:text-primary transition-colors">Hakkımızda</Link></li>
              <li><Link to="/sss" className="text-sm text-muted-foreground hover:text-primary transition-colors">SSS</Link></li>
              <li><Link to="/iletisim" className="text-sm text-muted-foreground hover:text-primary transition-colors">İletişim</Link></li>
              <li><Link to="/gizlilik" className="text-sm text-muted-foreground hover:text-primary transition-colors">KVKK & Gizlilik</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">İletişim</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm text-muted-foreground">
                <Mail className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <span>info@pawtrack.com</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-muted-foreground">
                <Phone className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <span>+90 (212) 555 0123</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <span>İstanbul, Türkiye</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-border mt-8 pt-8 text-center">
          <p className="text-sm text-muted-foreground">
            © 2026 PawTrack. Tüm hakları saklıdır.
          </p>
        </div>
      </div>
    </footer>
  );
}
