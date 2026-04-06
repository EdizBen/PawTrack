import { Card, CardContent } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { Button } from "../components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Mail, Phone, MapPin, Clock } from "lucide-react";

export default function Contact() {
  return (
    <div className="flex flex-col">
      <section className="px-5 lg:px-20 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-12">
            <h1 className="mb-4">İletişim</h1>
            <p className="text-muted-foreground text-lg">
              Size yardımcı olmak için buradayız. Bize ulaşın!
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Contact Form */}
            <Card className="border-0 shadow-lg lg:col-span-2">
              <CardContent className="p-8">
                <h3 className="font-semibold mb-6">Mesaj Gönderin</h3>
                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">Ad</Label>
                      <Input 
                        id="firstName" 
                        placeholder="Adınız" 
                        className="rounded-xl"
                        required
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="lastName">Soyad</Label>
                      <Input 
                        id="lastName" 
                        placeholder="Soyadınız" 
                        className="rounded-xl"
                        required
                      />
                    </div>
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
                    <Label htmlFor="subject">Konu</Label>
                    <Select required>
                      <SelectTrigger className="rounded-xl">
                        <SelectValue placeholder="Konu seçin" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="general">Genel Sorular</SelectItem>
                        <SelectItem value="technical">Teknik Destek</SelectItem>
                        <SelectItem value="billing">Fatura ve Ödeme</SelectItem>
                        <SelectItem value="feedback">Geri Bildirim</SelectItem>
                        <SelectItem value="partnership">İş Ortaklığı</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="message">Mesaj</Label>
                    <Textarea 
                      id="message" 
                      placeholder="Mesajınızı buraya yazın..." 
                      rows={6}
                      className="rounded-xl resize-none"
                      required
                    />
                  </div>
                  
                  <Button type="submit" className="w-full rounded-xl" size="lg">
                    Gönder
                  </Button>
                </form>
              </CardContent>
            </Card>
            
            {/* Contact Info */}
            <div className="space-y-6">
              <Card className="border-0 shadow-lg">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Mail className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">E-posta</h4>
                      <p className="text-sm text-muted-foreground">info@pawtrack.com</p>
                      <p className="text-sm text-muted-foreground">support@pawtrack.com</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center flex-shrink-0">
                      <Phone className="h-6 w-6 text-secondary" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Telefon</h4>
                      <p className="text-sm text-muted-foreground">+90 (212) 555 0123</p>
                      <p className="text-sm text-muted-foreground">+90 (216) 555 0456</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                      <MapPin className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Adres</h4>
                      <p className="text-sm text-muted-foreground">
                        Bağdat Caddesi No: 123<br />
                        Kadıköy, İstanbul<br />
                        Türkiye
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Clock className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Çalışma Saatleri</h4>
                      <p className="text-sm text-muted-foreground">
                        Pazartesi - Cuma: 09:00 - 18:00<br />
                        Cumartesi: 10:00 - 16:00<br />
                        Pazar: Kapalı
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="border-0 shadow-lg bg-gradient-to-br from-primary/10 to-secondary/10">
                <CardContent className="p-6 text-center">
                  <h3 className="font-semibold mb-2">Ortalama Yanıt Süremiz</h3>
                  <div className="text-4xl font-bold text-primary mb-2">2 saat</div>
                  <p className="text-sm text-muted-foreground">
                    Mesajlarınıza en kısa sürede yanıt vermeye çalışıyoruz
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
          
          {/* Map */}
          <Card className="border-0 shadow-lg mt-12">
            <CardContent className="p-0">
              <div className="w-full h-96 bg-muted rounded-xl overflow-hidden relative">
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary/10 to-secondary/10">
                  <div className="text-center">
                    <MapPin className="h-16 w-16 text-primary mx-auto mb-4" />
                    <p className="text-lg font-semibold">Harita Yükleniyor...</p>
                    <p className="text-sm text-muted-foreground">Google Maps entegrasyonu</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
