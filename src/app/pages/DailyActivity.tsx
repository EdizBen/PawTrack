import React from "react";
import { useParams } from "react-router";
import { Card, CardContent } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Plus, TrendingUp } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export default function DailyActivity() {
  const { petId } = useParams();
  
  const weeklyData = [
    { day: "Pzt", steps: 8500 },
    { day: "Sal", steps: 9200 },
    { day: "Çar", steps: 7800 },
    { day: "Per", steps: 10500 },
    { day: "Cum", steps: 9800 },
    { day: "Cmt", steps: 11200 },
    { day: "Paz", steps: 8900 }
  ];
  
  const todayActivities = [
    { time: "08:30", activity: "Sabah Yürüyüşü", duration: "45 dakika" },
    { time: "12:00", activity: "Oyun Zamanı", duration: "20 dakika" },
    { time: "16:30", activity: "Park Ziyareti", duration: "60 dakika" },
    { time: "20:00", activity: "Akşam Yürüyüşü", duration: "30 dakika" }
  ];
  
  const moods = ["😫", "😐", "🙂", "😊", "🤩"];
  const [selectedMood, setSelectedMood] = React.useState(3);
  
  return (
    <div className="p-5 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="mb-2">Günlük Aktivite</h1>
            <p className="text-muted-foreground">Charlie'nin aktivite takibi</p>
          </div>
          <Button className="rounded-xl">
            <Plus className="h-4 w-4 mr-2" />
            Aktivite Ekle
          </Button>
        </div>
        
        {/* Activity Rings */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="border-0 shadow-md">
            <CardContent className="p-6 text-center">
              <div className="relative w-32 h-32 mx-auto mb-4">
                <svg className="w-full h-full" viewBox="0 0 100 100">
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    stroke="#f3f3f5"
                    strokeWidth="8"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    stroke="#1A6B6B"
                    strokeWidth="8"
                    strokeDasharray={`${2 * Math.PI * 40 * 0.75} ${2 * Math.PI * 40}`}
                    strokeLinecap="round"
                    transform="rotate(-90 50 50)"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div>
                    <p className="text-2xl font-bold">75%</p>
                  </div>
                </div>
              </div>
              <h3 className="font-semibold mb-1">Adım Sayısı</h3>
              <p className="text-sm text-muted-foreground">7,500 / 10,000</p>
            </CardContent>
          </Card>
          
          <Card className="border-0 shadow-md">
            <CardContent className="p-6 text-center">
              <div className="relative w-32 h-32 mx-auto mb-4">
                <svg className="w-full h-full" viewBox="0 0 100 100">
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    stroke="#f3f3f5"
                    strokeWidth="8"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    stroke="#F4A261"
                    strokeWidth="8"
                    strokeDasharray={`${2 * Math.PI * 40 * 0.6} ${2 * Math.PI * 40}`}
                    strokeLinecap="round"
                    transform="rotate(-90 50 50)"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div>
                    <p className="text-2xl font-bold">60%</p>
                  </div>
                </div>
              </div>
              <h3 className="font-semibold mb-1">Oyun Süresi</h3>
              <p className="text-sm text-muted-foreground">90 / 150 dakika</p>
            </CardContent>
          </Card>
          
          <Card className="border-0 shadow-md">
            <CardContent className="p-6 text-center">
              <div className="relative w-32 h-32 mx-auto mb-4">
                <svg className="w-full h-full" viewBox="0 0 100 100">
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    stroke="#f3f3f5"
                    strokeWidth="8"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    stroke="#FF6B6B"
                    strokeWidth="8"
                    strokeDasharray={`${2 * Math.PI * 40 * 0.85} ${2 * Math.PI * 40}`}
                    strokeLinecap="round"
                    transform="rotate(-90 50 50)"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div>
                    <p className="text-2xl font-bold">85%</p>
                  </div>
                </div>
              </div>
              <h3 className="font-semibold mb-1">Uyku</h3>
              <p className="text-sm text-muted-foreground">10 / 12 saat</p>
            </CardContent>
          </Card>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            {/* Weekly Chart */}
            <Card className="border-0 shadow-md">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-semibold">Haftalık Aktivite</h3>
                  <div className="flex items-center gap-2 text-sm text-green-600">
                    <TrendingUp className="h-4 w-4" />
                    <span>+12% bu hafta</span>
                  </div>
                </div>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={weeklyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f3f3f5" />
                    <XAxis dataKey="day" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="steps" fill="#1A6B6B" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
            
            {/* Today's Activities */}
            <Card className="border-0 shadow-md">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4">Bugünün Aktiviteleri</h3>
                <div className="space-y-3">
                  {todayActivities.map((activity, index) => (
                    <div key={index} className="flex items-center gap-4 p-4 rounded-xl bg-muted">
                      <div className="text-sm font-semibold text-primary">{activity.time}</div>
                      <div className="flex-1">
                        <p className="font-medium text-sm">{activity.activity}</p>
                        <p className="text-xs text-muted-foreground">{activity.duration}</p>
                      </div>
                      <Button variant="ghost" size="sm" className="rounded-lg">
                        Düzenle
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
          
          {/* Mood Selector */}
          <div className="space-y-6">
            <Card className="border-0 shadow-md">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4">Bugün Nasıl?</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Charlie'nin bugünkü ruh halini seçin
                </p>
                <div className="flex justify-between gap-2">
                  {moods.map((mood, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedMood(index)}
                      className={`text-3xl p-3 rounded-xl transition-all ${
                        selectedMood === index ? "bg-primary/10 scale-110" : "bg-muted hover:bg-muted/70"
                      }`}
                    >
                      {mood}
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>
            
            <Card className="border-0 shadow-md">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4">İstatistikler</h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between text-sm mb-2">
                      <span className="text-muted-foreground">Günlük Hedef</span>
                      <span className="font-semibold">75%</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div className="h-full bg-primary" style={{ width: "75%" }}></div>
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex items-center justify-between text-sm mb-2">
                      <span className="text-muted-foreground">Haftalık Ortalama</span>
                      <span className="font-semibold">9,400 adım</span>
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex items-center justify-between text-sm mb-2">
                      <span className="text-muted-foreground">En İyi Gün</span>
                      <span className="font-semibold">Cumartesi</span>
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