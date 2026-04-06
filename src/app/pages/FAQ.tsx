import { Card, CardContent } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { Search, ChevronDown, ChevronUp } from "lucide-react";
import { Tabs, TabsList, TabsTrigger } from "../components/ui/tabs";
import { useState } from "react";
import React from "react";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  
  const categories = [
    {
      name: "Genel",
      questions: [
        {
          q: "PawTrack nedir?",
          a: "PawTrack, evcil hayvan sahiplerinin evcil dostlarının sağlık, beslenme ve konum takibini kolayca yapabilmelerini sağlayan kapsamlı bir web uygulamasıdır."
        },
        {
          q: "PawTrack'i nasıl kullanmaya başlarım?",
          a: "Ücretsiz hesap oluşturarak hemen başlayabilirsiniz. Kayıt olduktan sonra evcil hayvanınızı ekleyin ve tüm özellikleri kullanmaya başlayın."
        },
        {
          q: "Kaç tane evcil hayvan ekleyebilirim?",
          a: "Ücretsiz planda 2 evcil hayvan, Premium planda sınırsız evcil hayvan ekleyebilirsiniz."
        }
      ]
    },
    {
      name: "Abonelik",
      questions: [
        {
          q: "Ücretli plan gerekli mi?",
          a: "Hayır, temel özellikler ücretsizdir. Premium özellikler için aylık veya yıllık abonelik satın alabilirsiniz."
        },
        {
          q: "Aboneliğimi nasıl iptal edebilirim?",
          a: "Ayarlar > Abonelik bölümünden istediğiniz zaman aboneliğinizi iptal edebilirsiniz. İptal sonrası mevcut dönem sonuna kadar premium özellikleri kullanmaya devam edebilirsiniz."
        },
        {
          q: "Hangi ödeme yöntemlerini kabul ediyorsunuz?",
          a: "Kredi kartı, banka kartı ve havale ile ödeme alabiliyoruz. Tüm ödemeler güvenli SSL sertifikası ile korunmaktadır."
        }
      ]
    },
    {
      name: "Teknik",
      questions: [
        {
          q: "Mobil uygulama var mı?",
          a: "Şu anda web uygulaması olarak hizmet veriyoruz. iOS ve Android uygulamalarımız yakında yayınlanacak."
        },
        {
          q: "Verilerim güvende mi?",
          a: "Evet, tüm verileriniz şifrelenmiş sunucularda saklanır ve KVKK'ya uygun şekilde korunur."
        },
        {
          q: "İnternet olmadan kullanabilir miyim?",
          a: "Çevrimdışı mod şu anda desteklenmemektedir, ancak gelecek güncellemelerde bu özellik eklenecektir."
        }
      ]
    },
    {
      name: "Gizlilik",
      questions: [
        {
          q: "Verilerim kimlerle paylaşılıyor?",
          a: "Verileriniz kesinlikle üçüncü şahıslarla paylaşılmaz. Sadece sizin ve seçtiğiniz veterinerler erişebilir."
        },
        {
          q: "Hesabımı nasıl silebilirim?",
          a: "Ayarlar > Hesap > Hesabı Sil seçeneğinden hesabınızı kalıcı olarak silebilirsiniz. Bu işlem geri alınamaz."
        }
      ]
    }
  ];
  
  const toggleQuestion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };
  
  return (
    <div className="flex flex-col">
      <section className="px-5 lg:px-20 py-20">
        <div className="mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h1 className="mb-4">Sık Sorulan Sorular</h1>
            <p className="text-muted-foreground text-lg mb-8">
              Aradığınız cevapları burada bulabilirsiniz
            </p>
            
            <div className="relative max-w-md mx-auto">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input 
                placeholder="Soru ara..." 
                className="pl-10 rounded-xl"
              />
            </div>
          </div>
          
          {/* Category Tabs */}
          <div className="mb-8">
            <Tabs defaultValue="Genel" className="w-full">
              <TabsList className="w-full justify-start">
                {categories.map((category) => (
                  <TabsTrigger key={category.name} value={category.name}>
                    {category.name}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </div>
          
          {/* Questions */}
          <div className="space-y-4">
            {categories.flatMap((category, catIndex) =>
              category.questions.map((item, qIndex) => {
                const globalIndex = catIndex * 10 + qIndex;
                const isOpen = openIndex === globalIndex;
                
                return (
                  <Card key={globalIndex} className="border-0 shadow-md">
                    <CardContent className="p-0">
                      <button
                        onClick={() => toggleQuestion(globalIndex)}
                        className="w-full p-6 text-left flex items-center justify-between hover:bg-muted/50 transition-colors"
                      >
                        <h3 className="font-semibold pr-4">{item.q}</h3>
                        {isOpen ? (
                          <ChevronUp className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                        ) : (
                          <ChevronDown className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                        )}
                      </button>
                      {isOpen && (
                        <div className="px-6 pb-6">
                          <p className="text-muted-foreground">{item.a}</p>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                );
              })
            )}
          </div>
          
          {/* CTA Card */}
          <Card className="border-0 shadow-lg bg-gradient-to-br from-primary/10 to-secondary/10 mt-12">
            <CardContent className="p-8 text-center">
              <h3 className="font-semibold mb-2">Cevap bulamadınız mı?</h3>
              <p className="text-muted-foreground mb-4">
                Destek ekibimiz size yardımcı olmak için 7/24 hazır
              </p>
              <Button asChild className="rounded-xl">
                <a href="/destek">Bize Yazın</a>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}