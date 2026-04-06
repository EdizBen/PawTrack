import { useParams } from "react-router";
import { Card, CardContent } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { MapPin, Battery, Clock, AlertTriangle } from "lucide-react";
import { Badge } from "../components/ui/badge";

export default function LiveLocation() {
  const { petId } = useParams();
  
  const locationAlerts = [
    { time: "14:32", message: "Güvenli bölge dışına çıktı", type: "warning" },
    { time: "12:15", message: "Eve döndü", type: "success" },
    { time: "11:45", message: "Parka gitti", type: "info" }
  ];
  
  return (
    <div className="p-5 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="mb-2">Canlı Konum İzleme</h1>
          <p className="text-muted-foreground">Charlie'nin anlık konumu</p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            {/* Map Placeholder */}
            <Card className="border-0 shadow-md mb-6">
              <CardContent className="p-0 relative">
                <div className="w-full h-[500px] bg-muted rounded-xl overflow-hidden relative">
                  {/* Map would be here - using placeholder */}
                  <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary/10 to-secondary/10">
                    <div className="text-center">
                      <MapPin className="h-16 w-16 text-primary mx-auto mb-4" />
                      <p className="text-lg font-semibold">Harita Yükleniyor...</p>
                      <p className="text-sm text-muted-foreground">Google Maps entegrasyonu</p>
                    </div>
                  </div>
                  
                  {/* Location Pin */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                    <div className="relative">
                      <div className="w-16 h-16 rounded-full border-4 border-primary bg-card shadow-xl overflow-hidden">
                        <img 
                          src="https://images.unsplash.com/photo-1734966213753-1b361564bab4?w=100&h=100&fit=crop"
                          alt="Charlie"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="absolute -bottom-2 left-1/2 -translate-x-1/2">
                        <Badge className="bg-green-500 text-white">Çevrimiçi</Badge>
                      </div>
                    </div>
                  </div>
                  
                  {/* Safe Zone Circle */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full border-2 border-dashed border-primary/30 bg-primary/5"></div>
                </div>
                
                {/* Location Info Overlay */}
                <div className="absolute top-6 left-6 right-6">
                  <Card className="border-0 shadow-lg">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <p className="text-sm font-semibold mb-1">Şu Anki Konum</p>
                          <p className="text-sm text-muted-foreground">Bağdat Cad. No:234, Kadıköy, İstanbul</p>
                        </div>
                        <Button size="sm" variant="outline" className="rounded-lg">
                          Yol Tarifi
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CardContent>
            </Card>
            
            {/* Safe Zone Setup */}
            <Card className="border-0 shadow-md">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4">Güvenli Bölge Ayarları</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Evcil hayvanınız belirlediğiniz güvenli bölgenin dışına çıktığında bildirim alın
                </p>
                <div className="flex gap-3">
                  <Button variant="outline" className="rounded-xl">
                    Güvenli Bölge Çiz
                  </Button>
                  <Button variant="outline" className="rounded-xl">
                    Bildirimleri Yönet
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
          
          {/* Sidebar */}
          <div className="space-y-6">
            <Card className="border-0 shadow-md">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4">Cihaz Durumu</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">Son Güncelleme</span>
                    </div>
                    <span className="text-sm font-semibold">2 dakika önce</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Battery className="h-4 w-4 text-green-500" />
                      <span className="text-sm">Batarya</span>
                    </div>
                    <span className="text-sm font-semibold text-green-500">85%</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-primary" />
                      <span className="text-sm">GPS Durumu</span>
                    </div>
                    <Badge className="bg-green-500">Aktif</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="border-0 shadow-md">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4">Konum Geçmişi</h3>
                <div className="space-y-3">
                  {locationAlerts.map((alert, index) => (
                    <div key={index} className="p-3 rounded-xl bg-muted">
                      <div className="flex items-start gap-2">
                        <AlertTriangle className={`h-4 w-4 mt-0.5 ${
                          alert.type === "warning" ? "text-accent" : 
                          alert.type === "success" ? "text-green-500" : "text-primary"
                        }`} />
                        <div className="flex-1">
                          <p className="text-sm font-medium">{alert.message}</p>
                          <p className="text-xs text-muted-foreground">{alert.time}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <Button variant="outline" className="w-full mt-4 rounded-xl" size="sm">
                  Tüm Geçmişi Görüntüle
                </Button>
              </CardContent>
            </Card>
            
            <Card className="border-0 shadow-md">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4">İzleme Modu</h3>
                <div className="space-y-2">
                  <Button variant="outline" className="w-full justify-start rounded-xl" size="sm">
                    <MapPin className="h-4 w-4 mr-2" />
                    Gerçek Zamanlı İzleme
                  </Button>
                  <Button variant="outline" className="w-full justify-start rounded-xl" size="sm">
                    <Clock className="h-4 w-4 mr-2" />
                    Geçmiş İzler
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
