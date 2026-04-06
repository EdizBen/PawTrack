import { Link, useNavigate } from "react-router";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { PawPrint } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { useState } from "react";

export default function SignUp() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate("/dashboard");
  };
  
  return (
    <div className="min-h-screen flex">
      {/* Left side - Form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          <Link to="/" className="flex items-center gap-2 mb-8">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary">
              <PawPrint className="h-6 w-6 text-primary-foreground" />
            </div>
            <span className="text-2xl font-bold text-primary">PawTrack</span>
          </Link>
          
          <Card className="border-0 shadow-xl">
            <CardHeader>
              <CardTitle>Hesap Oluştur</CardTitle>
              <p className="text-sm text-muted-foreground">
                Ücretsiz hesabınızı oluşturun ve hemen başlayın
              </p>
            </CardHeader>
            <CardContent>
              {/* Progress Indicator */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Adım {step} / 3</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-primary transition-all duration-300"
                    style={{ width: `${(step / 3) * 100}%` }}
                  ></div>
                </div>
              </div>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Ad Soyad</Label>
                  <Input 
                    id="name" 
                    placeholder="Adınız ve soyadınız" 
                    className="rounded-xl"
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="email">E-posta</Label>
                  <Input 
                    id="email" 
                    type="email" 
                    placeholder="ornek@email.com" 
                    className="rounded-xl"
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="password">Şifre</Label>
                  <Input 
                    id="password" 
                    type="password" 
                    placeholder="En az 8 karakter" 
                    className="rounded-xl"
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="confirm-password">Şifre Tekrar</Label>
                  <Input 
                    id="confirm-password" 
                    type="password" 
                    placeholder="Şifrenizi tekrar girin" 
                    className="rounded-xl"
                    required
                  />
                </div>
                
                <Button type="submit" className="w-full rounded-xl">
                  Devam Et
                </Button>
              </form>
              
              <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-border"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="bg-card px-2 text-muted-foreground">veya</span>
                </div>
              </div>
              
              <div className="space-y-3">
                <Button variant="outline" className="w-full rounded-xl" type="button">
                  <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                    <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                  Google ile Devam Et
                </Button>
                
                <Button variant="outline" className="w-full rounded-xl" type="button">
                  <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
                  </svg>
                  Apple ile Devam Et
                </Button>
              </div>
              
              <p className="text-center text-sm text-muted-foreground mt-6">
                Zaten üyeniz?{" "}
                <Link to="/giris-yap" className="text-primary font-semibold hover:underline">
                  Giriş yapın
                </Link>
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
      
      {/* Right side - Illustration */}
      <div className="hidden lg:flex flex-1 bg-gradient-to-br from-primary/10 to-secondary/10 items-center justify-center p-8">
        <div className="max-w-md text-center">
          <div className="aspect-square mb-8 rounded-3xl overflow-hidden">
            <ImageWithFallback 
              src="https://images.unsplash.com/photo-1565194801011-a79465c75fca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600"
              alt="Pets illustration"
              className="w-full h-full object-cover"
            />
          </div>
          <h2 className="text-2xl font-bold mb-4">Tüylü Dostlarınız İçin En İyisi</h2>
          <p className="text-muted-foreground">
            Evcil hayvanlarınızın sağlık ve mutluluğunu tek bir platformdan yönetin
          </p>
        </div>
      </div>
    </div>
  );
}
