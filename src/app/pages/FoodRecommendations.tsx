import { Link } from "react-router";
import { Card, CardContent } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Star, Filter, Check } from "lucide-react";
import { Badge } from "../components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";

export default function FoodRecommendations() {
  const products = [
    {
      id: "1",
      name: "Royal Canin Golden Retriever Adult",
      brand: "Royal Canin",
      type: "Yetişkin Köpek Maması",
      rating: 4.8,
      reviews: 234,
      price: "₺1,250",
      image: "https://images.unsplash.com/photo-1684882726821-2999db517441?w=400&h=400&fit=crop",
      vetApproved: true,
      tags: ["Büyük Irk", "Yetişkin"]
    },
    {
      id: "2",
      name: "Acana Heritage Free-Run Poultry",
      brand: "Acana",
      type: "Tahılsız Köpek Maması",
      rating: 4.9,
      reviews: 456,
      price: "₺1,850",
      image: "https://images.unsplash.com/photo-1774797405308-5e178619b5ff?w=400&h=400&fit=crop",
      vetApproved: true,
      tags: ["Tahılsız", "Premium"]
    },
    {
      id: "3",
      name: "Hills Science Plan Adult Large Breed",
      brand: "Hills",
      type: "Büyük Irk Köpek Maması",
      rating: 4.7,
      reviews: 189,
      price: "₺1,150",
      image: "https://images.unsplash.com/photo-1596854331442-3cf47265cefb?w=400&h=400&fit=crop",
      vetApproved: true,
      tags: ["Büyük Irk", "Eklem Sağlığı"]
    },
    {
      id: "4",
      name: "Orijen Original Dog Food",
      brand: "Orijen",
      type: "Biyolojik Uygun Mama",
      rating: 4.9,
      reviews: 567,
      price: "₺2,150",
      image: "https://images.unsplash.com/photo-1684882726821-2999db517441?w=400&h=400&fit=crop",
      vetApproved: true,
      tags: ["Premium", "Yüksek Protein"]
    }
  ];
  
  return (
    <div className="p-5 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="mb-2">Mama Önerileri</h1>
          <p className="text-muted-foreground">Charlie için özel seçilmiş mamalar</p>
        </div>
        
        {/* Featured Banner */}
        <Card className="border-0 shadow-md bg-gradient-to-r from-primary/10 to-secondary/10 mb-8">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <Badge className="mb-2">Sponsorlu</Badge>
                <h3 className="font-semibold mb-2">%20 İndirim: Royal Canin Ürünlerinde</h3>
                <p className="text-sm text-muted-foreground">Bu ay sonuna kadar geçerli</p>
              </div>
              <Button className="rounded-xl">İncele</Button>
            </div>
          </CardContent>
        </Card>
        
        {/* Filters */}
        <Card className="border-0 shadow-md mb-6">
          <CardContent className="p-6">
            <div className="flex flex-wrap items-center gap-4">
              <Select defaultValue="dog">
                <SelectTrigger className="w-[180px] rounded-xl">
                  <SelectValue placeholder="Hayvan Türü" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="dog">Köpek</SelectItem>
                  <SelectItem value="cat">Kedi</SelectItem>
                </SelectContent>
              </Select>
              
              <Select defaultValue="adult">
                <SelectTrigger className="w-[180px] rounded-xl">
                  <SelectValue placeholder="Yaş Grubu" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="puppy">Yavru</SelectItem>
                  <SelectItem value="adult">Yetişkin</SelectItem>
                  <SelectItem value="senior">Yaşlı</SelectItem>
                </SelectContent>
              </Select>
              
              <Select defaultValue="all">
                <SelectTrigger className="w-[180px] rounded-xl">
                  <SelectValue placeholder="Özel Beslenme" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tümü</SelectItem>
                  <SelectItem value="grain-free">Tahılsız</SelectItem>
                  <SelectItem value="allergic">Alerjik</SelectItem>
                  <SelectItem value="neutered">Kısırlaştırılmış</SelectItem>
                </SelectContent>
              </Select>
              
              <Button variant="outline" className="rounded-xl">
                <Filter className="h-4 w-4 mr-2" />
                Daha Fazla Filtre
              </Button>
            </div>
          </CardContent>
        </Card>
        
        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <Card key={product.id} className="border-0 shadow-md hover:shadow-lg transition-shadow">
              <CardContent className="p-4">
                <div className="aspect-square rounded-xl overflow-hidden mb-4 bg-muted">
                  <img 
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                {product.vetApproved && (
                  <Badge variant="secondary" className="mb-2">
                    <Check className="h-3 w-3 mr-1" />
                    Veteriner Onaylı
                  </Badge>
                )}
                
                <h4 className="font-semibold mb-1 line-clamp-2">{product.name}</h4>
                <p className="text-sm text-muted-foreground mb-2">{product.brand} • {product.type}</p>
                
                <div className="flex items-center gap-1 mb-3">
                  <Star className="h-4 w-4 fill-secondary text-secondary" />
                  <span className="text-sm font-semibold">{product.rating}</span>
                  <span className="text-sm text-muted-foreground">({product.reviews})</span>
                </div>
                
                <div className="flex flex-wrap gap-1 mb-3">
                  {product.tags.map((tag, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
                
                <div className="flex items-center justify-between">
                  <p className="text-lg font-bold text-primary">{product.price}</p>
                  <Button size="sm" asChild className="rounded-xl">
                    <Link to={`/mama-siparisi/${product.id}`}>İncele</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
