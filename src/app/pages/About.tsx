import { Card, CardContent } from "../components/ui/card";
import { Heart, Users, Target, Award } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export default function About() {
  const team = [
    { name: "Ayşe Demir", role: "Kurucu & CEO", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop" },
    { name: "Mehmet Yılmaz", role: "CTO", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop" },
    { name: "Zeynep Kaya", role: "Ürün Müdürü", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop" },
    { name: "Can Özdemir", role: "Baş Tasarımcı", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop" }
  ];
  
  const values = [
    {
      icon: Heart,
      title: "Hayvan Sevgisi",
      description: "Evcil hayvanların sağlığı ve mutluluğu bizim önceliğimiz"
    },
    {
      icon: Users,
      title: "Topluluk",
      description: "Evcil hayvan sahipleri için güçlü bir topluluk oluşturuyoruz"
    },
    {
      icon: Target,
      title: "İnovasyon",
      description: "Sürekli gelişen teknoloji ile en iyi hizmeti sunuyoruz"
    },
    {
      icon: Award,
      title: "Kalite",
      description: "Her detayda mükemmelliği hedefliyoruz"
    }
  ];
  
  const stats = [
    { value: "50,000+", label: "Kullanıcı" },
    { value: "75,000+", label: "Evcil Hayvan" },
    { value: "34", label: "Şehir" },
    { value: "4.8/5", label: "Kullanıcı Puanı" }
  ];
  
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="px-5 lg:px-20 py-20 bg-gradient-to-br from-primary/10 to-secondary/10">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="mb-6">Hikayemiz</h1>
              <p className="text-lg text-muted-foreground mb-6">
                PawTrack, evcil hayvan sahiplerinin hayatını kolaylaştırmak ve tüylü dostlarının 
                en iyi bakımı almasını sağlamak amacıyla 2023 yılında kuruldu.
              </p>
              <p className="text-lg text-muted-foreground">
                Kurucu ekibimiz, kendi evcil hayvanlarının sağlık takibini yaparken yaşadığı 
                zorluklar nedeniyle PawTrack'i oluşturma kararı aldı. Bugün, binlerce mutlu 
                kullanıcıya hizmet veriyoruz.
              </p>
            </div>
            <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
              <ImageWithFallback 
                src="https://images.unsplash.com/photo-1758876203342-fc14c0bba67c?w=800&h=600&fit=crop"
                alt="PawTrack Team"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>
      
      {/* Mission Timeline */}
      <section className="px-5 lg:px-20 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-12">
            <h2 className="mb-4">Misyonumuz</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Her evcil hayvanın en iyi bakımı almasını ve sahiplerinin bu süreci kolayca 
              yönetebilmesini sağlamak
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <Card key={index} className="border-0 shadow-lg text-center">
                <CardContent className="p-6">
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <value.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">{value.title}</h3>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
      
      {/* Team Section */}
      <section className="px-5 lg:px-20 py-20 bg-muted/30">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-12">
            <h2 className="mb-4">Ekibimiz</h2>
            <p className="text-muted-foreground text-lg">
              Tutkulu ve deneyimli ekibimizle tanışın
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <Card key={index} className="border-0 shadow-lg text-center overflow-hidden">
                <div className="aspect-square overflow-hidden">
                  <img 
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardContent className="p-6">
                  <h4 className="font-semibold mb-1">{member.name}</h4>
                  <p className="text-sm text-muted-foreground">{member.role}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
      
      {/* Stats Section */}
      <section className="px-5 lg:px-20 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl lg:text-5xl font-bold text-primary mb-2">{stat.value}</div>
                <p className="text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
