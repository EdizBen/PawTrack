import { Card, CardContent } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Download } from "lucide-react";

export default function PrivacyPolicy() {
  const sections = [
    {
      title: "1. Genel Bilgiler",
      content: "Bu Kişisel Verilerin Korunması ve İşlenmesi Politikası (\"Politika\"), PawTrack (\"Şirket\", \"biz\" veya \"bizim\") tarafından işletilen PawTrack web uygulaması ve ilgili hizmetler (\"Hizmetler\") kapsamında toplanan kişisel verilerin işlenmesine ilişkin kuralları belirler."
    },
    {
      title: "2. Toplanan Veriler",
      content: "Hizmetlerimizi kullandığınızda aşağıdaki kişisel verilerinizi toplayabiliriz:\n\n• Kimlik Bilgileri: Ad, soyad, e-posta adresi, telefon numarası\n• Evcil Hayvan Bilgileri: Evcil hayvanınızın adı, türü, cinsi, yaşı, sağlık kayıtları\n• Kullanım Verileri: IP adresi, tarayıcı bilgileri, cihaz bilgileri\n• Konum Verileri: GPS konum bilgileri (sadece konum takibi özelliğini kullanıyorsanız)"
    },
    {
      title: "3. Verilerin Kullanım Amaçları",
      content: "Toplanan kişisel verileriniz aşağıdaki amaçlarla kullanılır:\n\n• Hizmetlerimizi sağlamak ve geliştirmek\n• Müşteri desteği sunmak\n• Aşı ve randevu hatırlatmaları göndermek\n• Güvenlik ve dolandırıcılık önleme\n• Yasal yükümlülükleri yerine getirmek"
    },
    {
      title: "4. Verilerin Paylaşımı",
      content: "Kişisel verileriniz aşağıdaki durumlarda üçüncü taraflarla paylaşılabilir:\n\n• Veteriner klinikleri ile (sadece sizin onayınız ile)\n• Hizmet sağlayıcılar (bulut depolama, analitik hizmetleri)\n• Yasal zorunluluklar (mahkeme kararı, yasal süreçler)\n\nVerileriniz kesinlikle ticari amaçlarla satılmaz veya kiralanmaz."
    },
    {
      title: "5. Veri Güvenliği",
      content: "Kişisel verilerinizin güvenliğini sağlamak için teknik ve idari önlemler alıyoruz:\n\n• SSL/TLS şifreleme\n• Güvenli veri merkezleri\n• Düzenli güvenlik denetimleri\n• Erişim kontrolü ve yetkilendirme\n• Veri yedekleme sistemleri"
    },
    {
      title: "6. Haklarınız",
      content: "KVKK kapsamında aşağıdaki haklara sahipsiniz:\n\n• Kişisel verilerinize erişim hakkı\n• Düzeltme ve güncelleme hakkı\n• Silme hakkı (unutulma hakkı)\n• İşlemenin sınırlandırılması hakkı\n• Veri taşınabilirliği hakkı\n• İtiraz hakkı\n\nHaklarınızı kullanmak için info@pawtrack.com adresinden bize ulaşabilirsiniz."
    },
    {
      title: "7. Çerezler",
      content: "Web sitemizde deneyiminizi iyileştirmek için çerezler kullanıyoruz. Çerez tercihlerinizi ayarlar bölümünden yönetebilirsiniz."
    },
    {
      title: "8. Değişiklikler",
      content: "Bu Politika'yı zaman zaman güncelleyebiliriz. Önemli değişiklikler olduğunda size e-posta ile bildirim göndereceğiz."
    },
    {
      title: "9. İletişim",
      content: "Bu Politika ile ilgili sorularınız için:\n\nE-posta: privacy@pawtrack.com\nAdres: İstanbul, Türkiye\nTelefon: +90 (212) 555 0123"
    }
  ];
  
  return (
    <div className="flex flex-col">
      <section className="px-5 lg:px-20 py-20">
        <div className="mx-auto max-w-4xl">
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h1 className="mb-2">KVKK & Gizlilik Sözleşmesi</h1>
                <Badge variant="secondary">Son Güncelleme: 6 Nisan 2026</Badge>
              </div>
              <Button variant="outline" className="rounded-xl">
                <Download className="h-4 w-4 mr-2" />
                PDF İndir
              </Button>
            </div>
            <p className="text-muted-foreground">
              Kişisel verilerinizin korunması bizim için önemlidir. Bu belge, verilerinizi nasıl 
              topladığımızı, kullandığımızı ve koruduğumuzu açıklar.
            </p>
          </div>
          
          {/* Table of Contents */}
          <Card className="border-0 shadow-md mb-8">
            <CardContent className="p-6">
              <h3 className="font-semibold mb-4">İçindekiler</h3>
              <div className="space-y-2">
                {sections.map((section, index) => (
                  <a
                    key={index}
                    href={`#section-${index}`}
                    className="block text-sm text-primary hover:underline"
                  >
                    {section.title}
                  </a>
                ))}
              </div>
            </CardContent>
          </Card>
          
          {/* Content */}
          <div className="space-y-8">
            {sections.map((section, index) => (
              <div key={index} id={`section-${index}`}>
                <h2 className="mb-4">{section.title}</h2>
                <p className="text-muted-foreground whitespace-pre-line leading-relaxed">
                  {section.content}
                </p>
              </div>
            ))}
          </div>
          
          {/* Acceptance */}
          <Card className="border-0 shadow-lg bg-primary/5 mt-12">
            <CardContent className="p-6">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <h3 className="font-semibold mb-2">Kabul ve Onay</h3>
                  <p className="text-sm text-muted-foreground">
                    Hizmetlerimizi kullanarak bu Gizlilik Politikası'nı okuduğunuzu, anladığınızı 
                    ve kabul ettiğinizi beyan edersiniz.
                  </p>
                </div>
                <div className="flex gap-2 flex-shrink-0">
                  <Button variant="outline" className="rounded-xl">
                    Reddet
                  </Button>
                  <Button className="rounded-xl">
                    Kabul Et
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
