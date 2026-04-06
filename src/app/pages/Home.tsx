import { Link } from "react-router";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { Heart, Calendar, Stethoscope, MapPin, Star, Play } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export default function Home() {
  const features = [
    {
      icon: Heart,
      title: "Sağlık Takibi",
      description: "Evcil hayvanınızın sağlık kayıtlarını tek bir yerde tutun"
    },
    {
      icon: Calendar,
      title: "Aşı Hatırlatıcı",
      description: "Aşı ve kontrol zamanlarını asla kaçırmayın"
    },
    {
      icon: Stethoscope,
      title: "Veteriner Randevusu",
      description: "Randevularınızı kolayca planlayın ve takip edin"
    },
    {
      icon: MapPin,
      title: "Konum İzleme",
      description: "Evcil dostunuzun nerede olduğunu her zaman bilin"
    }
  ];
  
  const testimonials = [
    {
      name: "Ayşe Yılmaz",
      pet: "Charlie ile",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop",
      rating: 5,
      text: "PawTrack sayesinde Charlie'nin tüm sağlık kayıtlarını tek yerden takip edebiliyorum. Aşı hatırlatıcıları çok kullanışlı!"
    },
    {
      name: "Mehmet Kaya",
      pet: "Luna ile",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop",
      rating: 5,
      text: "Veteriner randevularımı organize etmek hiç bu kadar kolay olmamıştı. Kesinlikle tavsiye ediyorum!"
    },
    {
      name: "Zeynep Demir",
      pet: "Max ve Bella ile",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop",
      rating: 5,
      text: "İki evcil hayvanımın tüm bilgilerini tek uygulamada tutabilmek harika. Konum izleme özelliği çok güvenli."
    }
  ];
  
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="px-5 lg:px-20 py-20 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl lg:text-5xl font-bold mb-6 text-foreground">
                Tüylü Dostunuzun En İyi Arkadaşı
              </h1>
              <p className="text-lg text-muted-foreground mb-8">
                PawTrack ile evcil hayvanınızın sağlığını, beslenmesini ve konumunu kolayca takip edin. 
                Veteriner randevularından aşı takvimlerine kadar her şey artık çok daha kolay!
              </p>
              <div className="flex flex-wrap gap-4">
                <Button size="lg" asChild className="rounded-xl">
                  <Link to="/kayit-ol">
                    Ücretsiz Başla
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="rounded-xl gap-2">
                  <Play className="h-5 w-5" />
                  Demo İzle
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl">
                <ImageWithFallback 
                  src="https://images.unsplash.com/photo-1601758177266-bc599de87707?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800"
                  alt="Happy pet owner with dog and cat"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-secondary rounded-3xl opacity-20 blur-3xl"></div>
              <div className="absolute -top-6 -left-6 w-48 h-48 bg-accent rounded-3xl opacity-20 blur-3xl"></div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Features Section */}
      <section id="ozellikler" className="px-5 lg:px-20 py-20 bg-muted/30">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Neler Sunuyoruz?</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Evcil hayvanınızın ihtiyacı olan her şey, tek bir uygulamada
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <feature.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="font-bold mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
      
      {/* App Preview Section */}
      <section className="px-5 lg:px-20 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
                <ImageWithFallback 
                  src="https://images.unsplash.com/photo-1598870783724-2ecf2e0653b2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800"
                  alt="PawTrack app on smartphone"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-3xl lg:text-4xl font-bold mb-6">
                Her Zaman Yanınızda
              </h2>
              <p className="text-muted-foreground mb-6">
                Mobil uygulamamız ile evcil hayvanınızın tüm bilgilerine dilediğiniz yerden ulaşın. 
                iOS ve Android cihazlarda sorunsuz çalışır.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="w-2 h-2 rounded-full bg-primary"></div>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Kullanıcı Dostu Arayüz</h4>
                    <p className="text-sm text-muted-foreground">Sezgisel tasarım ile kolayca kullanın</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="w-2 h-2 rounded-full bg-primary"></div>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Anlık Bildirimler</h4>
                    <p className="text-sm text-muted-foreground">Önemli hatırlatmaları kaçırmayın</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="w-2 h-2 rounded-full bg-primary"></div>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Güvenli Veri Saklama</h4>
                    <p className="text-sm text-muted-foreground">Verileriniz güvende</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      
      {/* Testimonials Section */}
      <section className="px-5 lg:px-20 py-20 bg-muted/30">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Kullanıcılarımız Ne Diyor?</h2>
            <p className="text-muted-foreground text-lg">
              Binlerce mutlu evcil hayvan sahibi PawTrack'i kullanıyor
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="border-0 shadow-lg">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4 mb-4">
                    <img 
                      src={testimonial.image} 
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div>
                      <h4 className="font-semibold">{testimonial.name}</h4>
                      <p className="text-sm text-muted-foreground">{testimonial.pet}</p>
                    </div>
                  </div>
                  <div className="flex gap-1 mb-3">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-secondary text-secondary" />
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground">{testimonial.text}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="px-5 lg:px-20 py-20">
        <div className="mx-auto max-w-4xl">
          <Card className="border-0 shadow-2xl bg-gradient-to-br from-primary to-primary/80 text-primary-foreground overflow-hidden relative">
            <CardContent className="p-12 text-center relative z-10">
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">
                Hemen Başlayın!
              </h2>
              <p className="text-lg mb-8 opacity-90">
                Ücretsiz hesap oluşturun ve tüylü dostunuzun bakımını kolaylaştırın
              </p>
              <Button size="lg" variant="secondary" asChild className="rounded-xl">
                <Link to="/kayit-ol">
                  Ücretsiz Kayıt Ol
                </Link>
              </Button>
            </CardContent>
            <div className="absolute top-0 right-0 w-64 h-64 bg-secondary rounded-full opacity-20 blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-accent rounded-full opacity-20 blur-3xl"></div>
          </Card>
        </div>
      </section>
    </div>
  );
}
