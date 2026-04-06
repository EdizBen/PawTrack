import { Link } from "react-router";
import { Card, CardContent } from "../components/ui/card";
import { PetCard } from "../components/PetCard";
import { Plus, Calendar, Bell, Heart } from "lucide-react";

export default function Dashboard() {
  const pets = [
    {
      id: "1",
      name: "Charlie",
      breed: "Golden Retriever",
      age: "3 yaşında",
      image: "https://images.unsplash.com/photo-1734966213753-1b361564bab4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600",
      nextAppointment: "15 Nisan, 14:00"
    },
    {
      id: "2",
      name: "Luna",
      breed: "British Shorthair",
      age: "2 yaşında",
      image: "https://images.unsplash.com/photo-1638639930738-11a71fca1b4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600",
      nextAppointment: "20 Nisan, 10:30"
    },
    {
      id: "3",
      name: "Max",
      breed: "Beagle",
      age: "5 yaşında",
      image: "https://images.unsplash.com/photo-1710263057077-99b950b20dff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600"
    }
  ];
  
  const recentActivities = [
    { text: "Charlie'nin aşı randevusu yarın", time: "2 saat önce", icon: Calendar },
    { text: "Luna'nın mama stoğu azalıyor", time: "5 saat önce", icon: Bell },
    { text: "Max'in aktivite hedefi tamamlandı", time: "1 gün önce", icon: Heart }
  ];
  
  return (
    <div className="p-5 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="mb-2">Evcil Hayvanlarım</h1>
          <p className="text-muted-foreground">Tüm dostlarınızı tek bir yerden yönetin</p>
        </div>
        
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card className="border-0 shadow-md">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Toplam Evcil Hayvan</p>
                  <h3 className="text-2xl font-bold">{pets.length}</h3>
                </div>
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Heart className="h-6 w-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="border-0 shadow-md">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Yaklaşan Randevular</p>
                  <h3 className="text-2xl font-bold">2</h3>
                </div>
                <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center">
                  <Calendar className="h-6 w-6 text-secondary" />
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="border-0 shadow-md">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Aktif Hatırlatıcılar</p>
                  <h3 className="text-2xl font-bold">5</h3>
                </div>
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                  <Bell className="h-6 w-6 text-accent" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Pets Grid */}
          <div className="lg:col-span-2">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {pets.map((pet) => (
                <PetCard key={pet.id} {...pet} />
              ))}
              
              {/* Add New Pet Card */}
              <Card className="border-2 border-dashed border-border hover:border-primary hover:shadow-md transition-all cursor-pointer group">
                <CardContent className="p-8 flex flex-col items-center justify-center text-center h-full min-h-[300px]">
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 group-hover:bg-primary group-hover:scale-110 transition-all flex items-center justify-center mb-4">
                    <Plus className="h-8 w-8 text-primary group-hover:text-primary-foreground" />
                  </div>
                  <h3 className="font-semibold mb-2">Yeni Evcil Hayvan Ekle</h3>
                  <p className="text-sm text-muted-foreground">
                    Yeni bir dostunuzu kaydedin ve takibini başlatın
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
          
          {/* Recent Activity */}
          <div>
            <Card className="border-0 shadow-md">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4">Son Aktiviteler</h3>
                <div className="space-y-4">
                  {recentActivities.map((activity, index) => (
                    <div key={index} className="flex items-start gap-3 pb-4 border-b border-border last:border-0 last:pb-0">
                      <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center flex-shrink-0">
                        <activity.icon className="h-5 w-5 text-muted-foreground" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium mb-1">{activity.text}</p>
                        <p className="text-xs text-muted-foreground">{activity.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
                
                <Link 
                  to="/aktivite/1" 
                  className="block text-center text-sm font-medium text-primary hover:underline mt-4"
                >
                  Tümünü Görüntüle
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
