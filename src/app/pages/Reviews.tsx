import { Card, CardContent } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Star, ThumbsUp } from "lucide-react";
import { Progress } from "../components/ui/progress";
import { Tabs, TabsList, TabsTrigger } from "../components/ui/tabs";

export default function Reviews() {
  const reviews = [
    {
      user: "Ayşe Yılmaz",
      pet: "Charlie ile",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
      rating: 5,
      date: "2 gün önce",
      text: "PawTrack kullanmaya başladıktan sonra Charlie'nin tüm sağlık kayıtlarını çok daha düzenli tutabiliyorum. Özellikle aşı hatırlatma özelliği çok işime yarıyor. Kesinlikle tavsiye ederim!",
      helpful: 24,
      featured: true
    },
    {
      user: "Mehmet Kaya",
      pet: "Luna ile",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
      rating: 5,
      date: "1 hafta önce",
      text: "Veteriner randevularını takip etmek için harika bir uygulama. Arayüzü çok kullanıcı dostu ve tüm özellikler bir arada. Luna'nın bakımı artık çok daha kolay.",
      helpful: 18
    },
    {
      user: "Zeynep Demir",
      pet: "Max ve Bella ile",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
      rating: 4,
      date: "2 hafta önce",
      text: "İki evcil hayvanım var ve ikisinin de kayıtlarını ayrı ayrı tutabilmek çok güzel. Mama siparişi özelliği de oldukça pratik. Tek eksik mobil uygulama henüz yok ama web versiyonu gayet iyi.",
      helpful: 12
    },
    {
      user: "Can Özdemir",
      pet: "Rocky ile",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
      rating: 5,
      date: "3 hafta önce",
      text: "Konum takibi özelliği sayesinde Rocky'yi kaybetme korkusu yaşamıyorum artık. GPS takip çok hassas çalışıyor. Harika bir uygulama!",
      helpful: 31
    }
  ];
  
  const ratingBreakdown = [
    { stars: 5, count: 1245, percentage: 78 },
    { stars: 4, count: 234, percentage: 15 },
    { stars: 3, count: 78, percentage: 5 },
    { stars: 2, count: 23, percentage: 1 },
    { stars: 1, count: 15, percentage: 1 }
  ];
  
  const totalReviews = ratingBreakdown.reduce((sum, item) => sum + item.count, 0);
  const averageRating = 4.8;
  
  return (
    <div className="p-5 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="mb-2">Değerlendirmeler ve Yorumlar</h1>
          <p className="text-muted-foreground">Kullanıcılarımızın deneyimleri</p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Rating Summary */}
          <div>
            <Card className="border-0 shadow-md mb-6">
              <CardContent className="p-6 text-center">
                <div className="text-5xl font-bold mb-2">{averageRating}</div>
                <div className="flex justify-center mb-2">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-secondary text-secondary" />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground">{totalReviews.toLocaleString()} Değerlendirme</p>
              </CardContent>
            </Card>
            
            <Card className="border-0 shadow-md">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4">Puan Dağılımı</h3>
                <div className="space-y-3">
                  {ratingBreakdown.map((item) => (
                    <div key={item.stars} className="flex items-center gap-3">
                      <div className="flex items-center gap-1 w-12">
                        <span className="text-sm font-medium">{item.stars}</span>
                        <Star className="h-3 w-3 fill-secondary text-secondary" />
                      </div>
                      <Progress value={item.percentage} className="flex-1" />
                      <span className="text-sm text-muted-foreground w-12 text-right">{item.count}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
          
          {/* Reviews List */}
          <div className="lg:col-span-2">
            <div className="mb-6 flex items-center justify-between">
              <Tabs defaultValue="newest">
                <TabsList>
                  <TabsTrigger value="newest">En Yeni</TabsTrigger>
                  <TabsTrigger value="highest">En Yüksek Puan</TabsTrigger>
                  <TabsTrigger value="lowest">En Düşük Puan</TabsTrigger>
                </TabsList>
              </Tabs>
              
              <Button className="rounded-xl">
                Yorum Yaz
              </Button>
            </div>
            
            <div className="space-y-6">
              {reviews.map((review, index) => (
                <Card 
                  key={index} 
                  className={`border-0 shadow-md ${review.featured ? "ring-2 ring-primary/20" : ""}`}
                >
                  <CardContent className="p-6">
                    {review.featured && (
                      <div className="mb-4">
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary">
                          ⭐ Öne Çıkan Yorum
                        </span>
                      </div>
                    )}
                    
                    <div className="flex items-start gap-4 mb-4">
                      <img 
                        src={review.avatar}
                        alt={review.user}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <div>
                            <h4 className="font-semibold">{review.user}</h4>
                            <p className="text-sm text-muted-foreground">{review.pet}</p>
                          </div>
                          <span className="text-sm text-muted-foreground">{review.date}</span>
                        </div>
                        <div className="flex gap-1 mb-3">
                          {Array.from({ length: review.rating }).map((_, i) => (
                            <Star key={i} className="h-4 w-4 fill-secondary text-secondary" />
                          ))}
                        </div>
                      </div>
                    </div>
                    
                    <p className="text-sm text-muted-foreground mb-4">{review.text}</p>
                    
                    <div className="flex items-center gap-4 pt-4 border-t border-border">
                      <button className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
                        <ThumbsUp className="h-4 w-4" />
                        <span>Faydalı ({review.helpful})</span>
                      </button>
                      <button className="text-sm text-muted-foreground hover:text-primary transition-colors">
                        Yanıtla
                      </button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            
            <div className="mt-6 text-center">
              <Button variant="outline" className="rounded-xl">
                Daha Fazla Yükle
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
