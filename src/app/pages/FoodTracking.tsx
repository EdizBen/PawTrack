import { useParams, Link } from "react-router";
import { Card, CardContent } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Plus, AlertCircle, TrendingDown } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export default function FoodTracking() {
  const { petId } = useParams();
  
  const weeklyData = [
    { day: "Pzt", amount: 280 },
    { day: "Sal", amount: 300 },
    { day: "Çar", amount: 290 },
    { day: "Per", amount: 285 },
    { day: "Cum", amount: 295 },
    { day: "Cmt", amount: 310 },
    { day: "Paz", amount: 275 }
  ];
  
  const feedingSchedule = [
    { time: "08:00", meal: "Sabah", completed: true },
    { time: "13:00", meal: "Öğle", completed: true },
    { time: "19:00", meal: "Akşam", completed: false }
  ];
  
  return (
    <div className="p-5 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="mb-2">Mama Takibi</h1>
            <p className="text-muted-foreground">Charlie'nin beslenme programı</p>
          </div>
          <Button className="rounded-xl">
            <Plus className="h-4 w-4 mr-2" />
            Öğün Ekle
          </Button>
        </div>
        
        {/* Low Stock Warning */}
        <Card className="border-0 shadow-md bg-accent/10 mb-6">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <AlertCircle className="h-5 w-5 text-accent flex-shrink-0" />
              <div className="flex-1">
                <p className="font-semibold text-sm">Mama Stoğu Azalıyor!</p>
                <p className="text-xs text-muted-foreground">Tahmini 3 gün içinde mama bitecek. Sipariş vermek için tıklayın.</p>
              </div>
              <Button size="sm" variant="secondary" asChild className="rounded-xl">
                <Link to="/mama-onerileri">Sipariş Ver</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            {/* Current Food */}
            <Card className="border-0 shadow-md">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4">Mevcut Mama</h3>
                <div className="flex items-start gap-4">
                  <div className="w-24 h-24 rounded-xl bg-muted flex-shrink-0"></div>
                  <div className="flex-1">
                    <h4 className="font-semibold mb-1">Royal Canin Golden Retriever Adult</h4>
                    <p className="text-sm text-muted-foreground mb-3">12 kg - Yetişkin Köpek Maması</p>
                    <div className="flex gap-4 text-sm">
                      <div>
                        <p className="text-muted-foreground">Protein</p>
                        <p className="font-semibold">27%</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Yağ</p>
                        <p className="font-semibold">15%</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Karbonhidrat</p>
                        <p className="font-semibold">48%</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            {/* Portion Tracker */}
            <Card className="border-0 shadow-md">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4">Günlük Porsiyon</h3>
                <div className="relative w-full h-32 bg-muted rounded-2xl overflow-hidden mb-4">
                  <div className="absolute bottom-0 left-0 right-0 h-3/4 bg-primary/20 flex items-end justify-center pb-4">
                    <span className="text-2xl font-bold text-primary">75%</span>
                  </div>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Günlük Hedef: 400g</span>
                  <span className="font-semibold">Tüketilen: 300g</span>
                </div>
              </CardContent>
            </Card>
            
            {/* Weekly Chart */}
            <Card className="border-0 shadow-md">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-6">Haftalık Tüketim</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={weeklyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f3f3f5" />
                    <XAxis dataKey="day" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="amount" fill="#F4A261" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
          
          {/* Feeding Schedule */}
          <div className="space-y-6">
            <Card className="border-0 shadow-md">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4">Beslenme Programı</h3>
                <div className="space-y-3">
                  {feedingSchedule.map((schedule, index) => (
                    <div 
                      key={index} 
                      className={`p-4 rounded-xl ${schedule.completed ? "bg-green-50 border border-green-200" : "bg-muted"}`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <p className="font-semibold text-sm">{schedule.meal}</p>
                        <p className="text-sm text-muted-foreground">{schedule.time}</p>
                      </div>
                      {schedule.completed ? (
                        <p className="text-xs text-green-600 font-medium">✓ Tamamlandı</p>
                      ) : (
                        <Button size="sm" variant="outline" className="w-full rounded-lg mt-2">
                          Mama Verildi
                        </Button>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
            
            <Card className="border-0 shadow-md">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4">Hızlı İşlemler</h3>
                <div className="space-y-2">
                  <Button variant="outline" className="w-full justify-start rounded-xl" size="sm" asChild>
                    <Link to="/mama-onerileri">
                      <Plus className="h-4 w-4 mr-2" />
                      Yeni Mama Keşfet
                    </Link>
                  </Button>
                  <Button variant="outline" className="w-full justify-start rounded-xl" size="sm">
                    <TrendingDown className="h-4 w-4 mr-2" />
                    Tüketim Raporu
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
