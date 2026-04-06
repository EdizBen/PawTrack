import { useParams } from "react-router";
import { Card, CardContent } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { StatusBadge } from "../components/StatusBadge";
import { Calendar, MapPin, Phone, Plus, Clock } from "lucide-react";

export default function VetAppointments() {
  const { petId } = useParams();
  
  const upcomingAppointments = [
    {
      date: "15 Nisan 2026",
      time: "14:00",
      clinic: "Pati Veteriner Kliniği",
      vet: "Dr. Ayşe Yılmaz",
      purpose: "Yıllık Kontrol",
      status: "confirmed" as const,
      address: "Bağdat Cad. No:123, Kadıköy",
      phone: "+90 (216) 555 0123"
    },
    {
      date: "20 Nisan 2026",
      time: "10:30",
      clinic: "Sevimli Dostlar Veteriner",
      vet: "Dr. Mehmet Kaya",
      purpose: "Aşı Randevusu",
      status: "pending" as const,
      address: "İstiklal Cad. No:456, Beyoğlu",
      phone: "+90 (212) 555 0456"
    }
  ];
  
  const pastAppointments = [
    {
      date: "1 Mart 2026",
      time: "15:00",
      clinic: "Pati Veteriner Kliniği",
      vet: "Dr. Ayşe Yılmaz",
      purpose: "Kontrol Muayenesi",
      status: "completed" as const
    },
    {
      date: "15 Ocak 2026",
      time: "11:00",
      clinic: "Sevimli Dostlar Veteriner",
      vet: "Dr. Mehmet Kaya",
      purpose: "Karma Aşı",
      status: "completed" as const
    }
  ];
  
  return (
    <div className="p-5 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="mb-2">Veteriner Randevuları</h1>
            <p className="text-muted-foreground">Charlie'nin veteriner takvibi</p>
          </div>
          <Button className="rounded-xl">
            <Plus className="h-4 w-4 mr-2" />
            Randevu Ekle
          </Button>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            {/* Upcoming Appointments */}
            <div>
              <h2 className="mb-4">Yaklaşan Randevular</h2>
              <div className="space-y-4">
                {upcomingAppointments.map((appointment, index) => (
                  <Card key={index} className="border-0 shadow-md hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="font-semibold mb-1">{appointment.purpose}</h3>
                          <p className="text-sm text-muted-foreground">{appointment.clinic}</p>
                        </div>
                        <StatusBadge status={appointment.status}>
                          {appointment.status === "confirmed" ? "Onaylandı" : "Bekliyor"}
                        </StatusBadge>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        <div className="flex items-center gap-2 text-sm">
                          <Calendar className="h-4 w-4 text-muted-foreground" />
                          <span>{appointment.date}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <Clock className="h-4 w-4 text-muted-foreground" />
                          <span>{appointment.time}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <MapPin className="h-4 w-4 text-muted-foreground" />
                          <span>{appointment.address}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <Phone className="h-4 w-4 text-muted-foreground" />
                          <span>{appointment.phone}</span>
                        </div>
                      </div>
                      
                      <div className="p-3 rounded-xl bg-muted text-sm">
                        <p className="text-muted-foreground">
                          <strong>Veteriner:</strong> {appointment.vet}
                        </p>
                      </div>
                      
                      <div className="flex gap-2 mt-4">
                        <Button variant="outline" size="sm" className="rounded-lg">
                          Haritada Göster
                        </Button>
                        <Button variant="outline" size="sm" className="rounded-lg">
                          Düzenle
                        </Button>
                        <Button variant="ghost" size="sm" className="rounded-lg text-destructive">
                          İptal Et
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
            
            {/* Past Appointments */}
            <div>
              <h2 className="mb-4">Geçmiş Randevular</h2>
              <div className="space-y-4">
                {pastAppointments.map((appointment, index) => (
                  <Card key={index} className="border-0 shadow-md">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="font-semibold">{appointment.purpose}</h3>
                            <StatusBadge status="completed">Tamamlandı</StatusBadge>
                          </div>
                          <p className="text-sm text-muted-foreground mb-1">{appointment.clinic} • {appointment.vet}</p>
                          <p className="text-sm text-muted-foreground">{appointment.date} - {appointment.time}</p>
                        </div>
                        <Button variant="ghost" size="sm" className="rounded-lg">
                          Detaylar
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
          
          {/* Calendar Sidebar */}
          <div>
            <Card className="border-0 shadow-md mb-6">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold">Nisan 2026</h3>
                  <Button variant="ghost" size="sm" className="rounded-lg">
                    <Calendar className="h-4 w-4" />
                  </Button>
                </div>
                
                <div className="grid grid-cols-7 gap-2 text-center mb-2">
                  {["P", "S", "Ç", "P", "C", "C", "P"].map((day, i) => (
                    <div key={i} className="text-xs font-medium text-muted-foreground">
                      {day}
                    </div>
                  ))}
                </div>
                
                <div className="grid grid-cols-7 gap-2 text-center">
                  {Array.from({ length: 30 }, (_, i) => i + 1).map((day) => (
                    <div
                      key={day}
                      className={`text-sm p-2 rounded-lg hover:bg-muted cursor-pointer ${
                        day === 15 || day === 20 ? "bg-primary text-primary-foreground font-semibold" : ""
                      }`}
                    >
                      {day}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
            
            <Card className="border-0 shadow-md">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4">Hızlı İşlemler</h3>
                <div className="space-y-2">
                  <Button variant="outline" className="w-full justify-start rounded-xl" size="sm">
                    <Calendar className="h-4 w-4 mr-2" />
                    Acil Randevu Al
                  </Button>
                  <Button variant="outline" className="w-full justify-start rounded-xl" size="sm">
                    <Phone className="h-4 w-4 mr-2" />
                    Veteriner Ara
                  </Button>
                  <Button variant="outline" className="w-full justify-start rounded-xl" size="sm">
                    <MapPin className="h-4 w-4 mr-2" />
                    Yakındaki Klinikler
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
