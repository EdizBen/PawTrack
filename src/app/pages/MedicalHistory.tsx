import { useParams } from "react-router";
import { Card, CardContent } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Plus, Download, FileText } from "lucide-react";

export default function MedicalHistory() {
  const { petId } = useParams();
  
  const medicalEvents = [
    {
      year: "2026",
      events: [
        {
          date: "5 Nisan 2026",
          diagnosis: "Rutin Kontrol",
          vet: "Dr. Ayşe Yılmaz",
          clinic: "Pati Veteriner Kliniği",
          medications: ["Multivitamin Takviyesi"],
          notes: "Charlie genel sağlık durumu çok iyi. Kilo ideal seviyede. Bir sonraki kontrol 6 ay sonra önerildi.",
          documents: ["Kontrol Raporu.pdf"]
        },
        {
          date: "15 Mart 2026",
          diagnosis: "Aşı Uygulaması - Kuduz",
          vet: "Dr. Mehmet Kaya",
          clinic: "Sevimli Dostlar Veteriner",
          medications: ["Kuduz Aşısı"],
          notes: "Kuduz aşısı başarıyla uygulandı. Herhangi bir yan etki gözlemlenmedi.",
          documents: ["Aşı Kartı.pdf"]
        }
      ]
    },
    {
      year: "2025",
      events: [
        {
          date: "20 Aralık 2025",
          diagnosis: "Kulak Enfeksiyonu",
          vet: "Dr. Ayşe Yılmaz",
          clinic: "Pati Veteriner Kliniği",
          medications: ["Otomax Kulak Damlası", "Antibiyotik (7 gün)"],
          notes: "Hafif kulak enfeksiyonu tespit edildi. 7 günlük antibiyotik tedavisi ve kulak damlası önerildi. Kontrol muayenesi 10 gün sonra.",
          documents: ["Tedavi Raporu.pdf", "Reçete.pdf"]
        }
      ]
    }
  ];
  
  return (
    <div className="p-5 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="mb-2">Tıbbi Geçmiş</h1>
            <p className="text-muted-foreground">Charlie'nin sağlık kayıtları</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" className="rounded-xl">
              <Download className="h-4 w-4 mr-2" />
              PDF İndir
            </Button>
            <Button className="rounded-xl">
              <Plus className="h-4 w-4 mr-2" />
              Kayıt Ekle
            </Button>
          </div>
        </div>
        
        {/* Timeline */}
        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-border hidden md:block"></div>
          
          {medicalEvents.map((yearGroup, yearIndex) => (
            <div key={yearIndex} className="mb-12">
              <div className="flex items-center gap-4 mb-6">
                <div className="relative z-10 w-16 h-16 rounded-2xl bg-primary flex items-center justify-center text-primary-foreground font-bold">
                  {yearGroup.year}
                </div>
                <div className="flex-1 h-px bg-border"></div>
              </div>
              
              <div className="space-y-6 md:pl-24">
                {yearGroup.events.map((event, eventIndex) => (
                  <Card key={eventIndex} className="border-0 shadow-md hover:shadow-lg transition-shadow relative">
                    {/* Timeline Dot */}
                    <div className="absolute -left-24 top-8 w-4 h-4 rounded-full bg-primary border-4 border-background hidden md:block"></div>
                    
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <p className="text-sm text-muted-foreground mb-1">{event.date}</p>
                          <h3 className="font-semibold mb-1">{event.diagnosis}</h3>
                          <p className="text-sm text-muted-foreground">{event.clinic} • {event.vet}</p>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        <div className="p-4 rounded-xl bg-muted">
                          <p className="text-sm font-semibold mb-2">İlaçlar</p>
                          <ul className="space-y-1">
                            {event.medications.map((med, medIndex) => (
                              <li key={medIndex} className="text-sm text-muted-foreground">• {med}</li>
                            ))}
                          </ul>
                        </div>
                        
                        <div className="p-4 rounded-xl bg-muted">
                          <p className="text-sm font-semibold mb-2">Ekli Belgeler</p>
                          <div className="space-y-2">
                            {event.documents.map((doc, docIndex) => (
                              <button key={docIndex} className="flex items-center gap-2 text-sm text-primary hover:underline">
                                <FileText className="h-4 w-4" />
                                {doc}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                      
                      <div className="p-4 rounded-xl bg-primary/5 border border-primary/20">
                        <p className="text-sm font-semibold mb-1">Notlar</p>
                        <p className="text-sm text-muted-foreground">{event.notes}</p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
