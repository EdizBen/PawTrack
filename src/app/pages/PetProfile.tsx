import { useParams, Link } from "react-router";
import { Card, CardContent } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Edit, Calendar, Stethoscope, FileText } from "lucide-react";

export default function PetProfile() {
  const { petId } = useParams();
  
  const petData = {
    name: "Charlie",
    breed: "Golden Retriever",
    age: "3 yaşında",
    weight: "32 kg",
    image: "https://images.unsplash.com/photo-1734966213753-1b361564bab4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800",
    birthDate: "15 Mart 2023",
    color: "Altın Sarısı",
    neutered: "Evet",
    microchip: "TR-123456789",
    insurance: "PetSafe - Premium Paket"
  };
  
  const upcomingEvents = [
    { type: "Aşı", name: "Kuduz Rapel", date: "15 Nisan 2026", icon: Calendar },
    { type: "Kontrol", name: "Yıllık Check-up", date: "1 Mayıs 2026", icon: Stethoscope }
  ];
  
  return (
    <div className="p-5 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Hero Banner */}
        <Card className="border-0 shadow-lg mb-8 overflow-hidden">
          <div className="h-48 bg-gradient-to-br from-primary/20 to-secondary/20 relative">
            <div className="absolute inset-0 flex items-end p-8">
              <div className="flex items-end gap-6 w-full">
                <div className="w-32 h-32 rounded-3xl border-4 border-card overflow-hidden shadow-xl -mb-8">
                  <img 
                    src={petData.image}
                    alt={petData.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 mb-4">
                  <h1 className="text-white mb-1">{petData.name}</h1>
                  <p className="text-white/90">{petData.breed} • {petData.age} • {petData.weight}</p>
                </div>
                <Button className="rounded-xl mb-4">
                  <Edit className="h-4 w-4 mr-2" />
                  Profili Düzenle
                </Button>
              </div>
            </div>
          </div>
          <div className="p-8 pt-12"></div>
        </Card>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <Tabs defaultValue="genel" className="w-full">
              <TabsList className="w-full justify-start border-b rounded-none h-auto p-0 bg-transparent">
                <TabsTrigger value="genel" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent">
                  Genel Bilgiler
                </TabsTrigger>
                <TabsTrigger value="saglik" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent">
                  Sağlık
                </TabsTrigger>
                <TabsTrigger value="aktivite" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent">
                  Aktivite
                </TabsTrigger>
                <TabsTrigger value="mama" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent">
                  Mama
                </TabsTrigger>
                <TabsTrigger value="belgeler" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent">
                  Belgeler
                </TabsTrigger>
              </TabsList>
              
              <TabsContent value="genel" className="mt-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Card className="border-0 shadow-md">
                    <CardContent className="p-6">
                      <p className="text-sm text-muted-foreground mb-1">Doğum Tarihi</p>
                      <p className="font-semibold">{petData.birthDate}</p>
                    </CardContent>
                  </Card>
                  
                  <Card className="border-0 shadow-md">
                    <CardContent className="p-6">
                      <p className="text-sm text-muted-foreground mb-1">Cins</p>
                      <p className="font-semibold">{petData.breed}</p>
                    </CardContent>
                  </Card>
                  
                  <Card className="border-0 shadow-md">
                    <CardContent className="p-6">
                      <p className="text-sm text-muted-foreground mb-1">Renk</p>
                      <p className="font-semibold">{petData.color}</p>
                    </CardContent>
                  </Card>
                  
                  <Card className="border-0 shadow-md">
                    <CardContent className="p-6">
                      <p className="text-sm text-muted-foreground mb-1">Kısırlaştırma Durumu</p>
                      <p className="font-semibold">{petData.neutered}</p>
                    </CardContent>
                  </Card>
                  
                  <Card className="border-0 shadow-md">
                    <CardContent className="p-6">
                      <p className="text-sm text-muted-foreground mb-1">Mikro Chip No</p>
                      <p className="font-semibold">{petData.microchip}</p>
                    </CardContent>
                  </Card>
                  
                  <Card className="border-0 shadow-md">
                    <CardContent className="p-6">
                      <p className="text-sm text-muted-foreground mb-1">Sigorta Bilgisi</p>
                      <p className="font-semibold">{petData.insurance}</p>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
              
              <TabsContent value="saglik" className="mt-6">
                <Card className="border-0 shadow-md">
                  <CardContent className="p-8 text-center">
                    <Stethoscope className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="font-semibold mb-2">Sağlık Kayıtları</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      {petData.name}'in sağlık kayıtlarını buradan görüntüleyebilirsiniz
                    </p>
                    <Button asChild className="rounded-xl">
                      <Link to={`/tibbi-gecmis/${petId}`}>
                        Tıbbi Geçmişi Görüntüle
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="aktivite" className="mt-6">
                <Card className="border-0 shadow-md">
                  <CardContent className="p-8 text-center">
                    <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="font-semibold mb-2">Aktivite Takibi</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      {petData.name}'in günlük aktivitelerini takip edin
                    </p>
                    <Button asChild className="rounded-xl">
                      <Link to={`/aktivite/${petId}`}>
                        Aktiviteleri Görüntüle
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="mama" className="mt-6">
                <Card className="border-0 shadow-md">
                  <CardContent className="p-8 text-center">
                    <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="font-semibold mb-2">Beslenme Takibi</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      {petData.name}'in beslenme programını yönetin
                    </p>
                    <Button asChild className="rounded-xl">
                      <Link to={`/mama-takibi/${petId}`}>
                        Mama Takibine Git
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="belgeler" className="mt-6">
                <Card className="border-0 shadow-md">
                  <CardContent className="p-8 text-center">
                    <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="font-semibold mb-2">Henüz Belge Yok</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      Veteriner raporları, aşı kartı gibi belgeleri buraya ekleyebilirsiniz
                    </p>
                    <Button className="rounded-xl">
                      Belge Ekle
                    </Button>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
          
          {/* Upcoming Events Sidebar */}
          <div>
            <Card className="border-0 shadow-md">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4">Yaklaşan Etkinlikler</h3>
                <div className="space-y-4">
                  {upcomingEvents.map((event, index) => (
                    <div key={index} className="p-4 rounded-xl bg-muted">
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <event.icon className="h-5 w-5 text-primary" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs text-muted-foreground mb-1">{event.type}</p>
                          <p className="font-semibold text-sm mb-1">{event.name}</p>
                          <p className="text-xs text-muted-foreground">{event.date}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="flex gap-2 mt-4">
                  <Button variant="outline" className="flex-1 rounded-xl" asChild>
                    <Link to={`/asi-takvimi/${petId}`}>
                      Aşı Takvimi
                    </Link>
                  </Button>
                  <Button variant="outline" className="flex-1 rounded-xl" asChild>
                    <Link to={`/veteriner-randevulari/${petId}`}>
                      Randevular
                    </Link>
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
