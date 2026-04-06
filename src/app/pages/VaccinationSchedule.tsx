import { useParams } from "react-router";
import { Card, CardContent } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { StatusBadge } from "../components/StatusBadge";
import { Calendar, Plus, Filter } from "lucide-react";
import { Tabs, TabsList, TabsTrigger } from "../components/ui/tabs";

export default function VaccinationSchedule() {
  const { petId } = useParams();
  
  const vaccines = [
    { name: "Karma Aşı (DHPPi)", date: "15 Ocak 2026", nextDate: "15 Ocak 2027", status: "completed" as const },
    { name: "Kuduz Aşısı", date: "15 Şubat 2026", nextDate: "15 Nisan 2026", status: "pending" as const },
    { name: "Leptospiroz", date: "20 Mart 2026", nextDate: "20 Mart 2027", status: "completed" as const },
    { name: "Bordetella", date: "10 Nisan 2025", nextDate: "10 Nisan 2026", status: "overdue" as const },
    { name: "Giardia", date: "1 Mayıs 2026", nextDate: "1 Mayıs 2027", status: "pending" as const }
  ];
  
  return (
    <div className="p-5 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="mb-2">Aşı Takvimi</h1>
            <p className="text-muted-foreground">Charlie'nin aşı takip programı</p>
          </div>
          <Button className="rounded-xl">
            <Plus className="h-4 w-4 mr-2" />
            Aşı Ekle
          </Button>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-3">
            {/* Filter Bar */}
            <div className="mb-6">
              <Tabs defaultValue="all" className="w-full">
                <TabsList className="w-full justify-start">
                  <TabsTrigger value="all">Tümü</TabsTrigger>
                  <TabsTrigger value="completed">Tamamlanan</TabsTrigger>
                  <TabsTrigger value="pending">Bekleyen</TabsTrigger>
                  <TabsTrigger value="overdue">Gecikmeli</TabsTrigger>
                </TabsList>
              </Tabs>
            </div>
            
            {/* Vaccine Table */}
            <Card className="border-0 shadow-md">
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-muted/50">
                      <tr>
                        <th className="text-left p-4 font-semibold text-sm">Aşı Adı</th>
                        <th className="text-left p-4 font-semibold text-sm">Yapılma Tarihi</th>
                        <th className="text-left p-4 font-semibold text-sm">Sonraki Tarih</th>
                        <th className="text-left p-4 font-semibold text-sm">Durum</th>
                        <th className="text-left p-4 font-semibold text-sm">İşlem</th>
                      </tr>
                    </thead>
                    <tbody>
                      {vaccines.map((vaccine, index) => (
                        <tr key={index} className="border-b border-border last:border-0">
                          <td className="p-4 font-medium">{vaccine.name}</td>
                          <td className="p-4 text-sm text-muted-foreground">{vaccine.date}</td>
                          <td className="p-4 text-sm text-muted-foreground">{vaccine.nextDate}</td>
                          <td className="p-4">
                            <StatusBadge status={vaccine.status}>
                              {vaccine.status === "completed" && "Tamamlandı"}
                              {vaccine.status === "pending" && "Bekliyor"}
                              {vaccine.status === "overdue" && "Gecikti"}
                            </StatusBadge>
                          </td>
                          <td className="p-4">
                            <Button variant="ghost" size="sm" className="rounded-lg">
                              Düzenle
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>
          
          {/* Calendar Mini View */}
          <div>
            <Card className="border-0 shadow-md mb-6">
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Calendar className="h-5 w-5 text-primary" />
                  <h3 className="font-semibold">Nisan 2026</h3>
                </div>
                
                <div className="grid grid-cols-7 gap-2 text-center mb-2">
                  {["Pt", "Sa", "Ça", "Pe", "Cu", "Ct", "Pz"].map((day) => (
                    <div key={day} className="text-xs font-medium text-muted-foreground">
                      {day}
                    </div>
                  ))}
                </div>
                
                <div className="grid grid-cols-7 gap-2 text-center">
                  {Array.from({ length: 30 }, (_, i) => i + 1).map((day) => (
                    <div
                      key={day}
                      className={`text-sm p-2 rounded-lg hover:bg-muted cursor-pointer ${
                        day === 15 ? "bg-secondary text-secondary-foreground font-semibold" : 
                        day === 10 ? "bg-destructive text-destructive-foreground font-semibold" : ""
                      }`}
                    >
                      {day}
                    </div>
                  ))}
                </div>
                
                <div className="mt-4 pt-4 border-t border-border space-y-2">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-secondary"></div>
                    <span className="text-xs text-muted-foreground">Yaklaşan Aşı</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-destructive"></div>
                    <span className="text-xs text-muted-foreground">Gecikmeli</span>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="border-0 shadow-md">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-3">Aşı İstatistikleri</h3>
                <div className="space-y-3">
                  <div>
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span className="text-muted-foreground">Tamamlanan</span>
                      <span className="font-semibold">2/5</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div className="h-full bg-green-500" style={{ width: "40%" }}></div>
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span className="text-muted-foreground">Bekleyen</span>
                      <span className="font-semibold">2/5</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div className="h-full bg-yellow-500" style={{ width: "40%" }}></div>
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span className="text-muted-foreground">Gecikmeli</span>
                      <span className="font-semibold">1/5</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div className="h-full bg-red-500" style={{ width: "20%" }}></div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
