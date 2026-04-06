import { useParams, useNavigate } from "react-router";
import { Card, CardContent } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Star, Truck, Shield, Heart, Minus, Plus } from "lucide-react";
import { Badge } from "../components/ui/badge";
import { Checkbox } from "../components/ui/checkbox";
import { useState } from "react";
import React from "react";

export default function FoodOrder() {
  const { productId } = useParams();
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);
  const [subscription, setSubscription] = useState(false);
  
  const product = {
    name: "Royal Canin Golden Retriever Adult",
    brand: "Royal Canin",
    type: "Yetişkin Köpek Maması - Büyük Irk",
    rating: 4.8,
    reviews: 234,
    price: 1250,
    image: "https://images.unsplash.com/photo-1684882726821-2999db517441?w=600&h=600&fit=crop",
    sizes: [
      { label: "3 kg", price: 450 },
      { label: "12 kg", price: 1250, selected: true },
      { label: "24 kg", price: 2100 }
    ]
  };
  
  const relatedProducts = [
    { id: "2", name: "Acana Heritage Free-Run", image: "https://images.unsplash.com/photo-1774797405308-5e178619b5ff?w=200&h=200&fit=crop", price: 1850 },
    { id: "3", name: "Hills Science Plan Adult", image: "https://images.unsplash.com/photo-1596854331442-3cf47265cefb?w=200&h=200&fit=crop", price: 1150 },
  ];
  
  const handleOrder = () => {
    navigate("/siparis-gecmisi");
  };
  
  return (
    <div className="p-5 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Image */}
          <div>
            <div className="aspect-square rounded-3xl overflow-hidden bg-muted mb-4">
              <img 
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="grid grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="aspect-square rounded-xl overflow-hidden bg-muted cursor-pointer hover:opacity-75 transition-opacity">
                  <img src={product.image} alt="" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </div>
          
          {/* Product Details */}
          <div>
            <Badge variant="secondary" className="mb-3">
              <Shield className="h-3 w-3 mr-1" />
              Veteriner Onaylı
            </Badge>
            
            <h1 className="mb-2">{product.name}</h1>
            <p className="text-muted-foreground mb-4">{product.brand} • {product.type}</p>
            
            <div className="flex items-center gap-2 mb-6">
              <div className="flex">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-secondary text-secondary" />
                ))}
              </div>
              <span className="font-semibold">{product.rating}</span>
              <span className="text-muted-foreground">({product.reviews} değerlendirme)</span>
            </div>
            
            <div className="mb-6">
              <Label className="mb-3 block">Paket Seçimi</Label>
              <div className="grid grid-cols-3 gap-3">
                {product.sizes.map((size, index) => (
                  <button
                    key={index}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      size.selected ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"
                    }`}
                  >
                    <p className="font-semibold">{size.label}</p>
                    <p className="text-sm text-muted-foreground">₺{size.price}</p>
                  </button>
                ))}
              </div>
            </div>
            
            <div className="mb-6">
              <Label className="mb-3 block">Miktar</Label>
              <div className="flex items-center gap-3">
                <Button 
                  variant="outline" 
                  size="icon" 
                  className="rounded-xl"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <Input 
                  type="number" 
                  value={quantity} 
                  className="w-20 text-center rounded-xl"
                  readOnly
                />
                <Button 
                  variant="outline" 
                  size="icon" 
                  className="rounded-xl"
                  onClick={() => setQuantity(quantity + 1)}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>
            
            <Card className="border-primary/20 bg-primary/5 mb-6">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <Checkbox 
                    id="subscription" 
                    checked={subscription}
                    onCheckedChange={(checked) => setSubscription(checked as boolean)}
                  />
                  <div className="flex-1">
                    <label htmlFor="subscription" className="font-semibold cursor-pointer block mb-1">
                      Abonelik ile %15 İndirim
                    </label>
                    <p className="text-sm text-muted-foreground">Her 4 haftada bir otomatik teslimat</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <div className="mb-6 pb-6 border-b border-border">
              <div className="flex items-center justify-between mb-3">
                <span className="text-muted-foreground">Birim Fiyat</span>
                <span className="font-semibold">₺{product.price}</span>
              </div>
              {subscription && (
                <div className="flex items-center justify-between mb-3 text-green-600">
                  <span>Abonelik İndirimi</span>
                  <span className="font-semibold">-₺{Math.round(product.price * 0.15)}</span>
                </div>
              )}
              <div className="flex items-center justify-between text-lg">
                <span className="font-semibold">Toplam</span>
                <span className="font-bold text-primary">
                  ₺{subscription ? Math.round(product.price * quantity * 0.85) : product.price * quantity}
                </span>
              </div>
            </div>
            
            <div className="flex gap-3 mb-6">
              <Button onClick={handleOrder} className="flex-1 rounded-xl" size="lg">
                Sepete Ekle
              </Button>
              <Button onClick={handleOrder} variant="outline" className="flex-1 rounded-xl" size="lg">
                Hemen Satın Al
              </Button>
              <Button variant="outline" size="icon" className="rounded-xl">
                <Heart className="h-5 w-5" />
              </Button>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-3 p-3 rounded-xl bg-muted">
                <Truck className="h-5 w-5 text-primary" />
                <div>
                  <p className="text-sm font-semibold">Ücretsiz Kargo</p>
                  <p className="text-xs text-muted-foreground">500₺ üzeri</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-xl bg-muted">
                <Shield className="h-5 w-5 text-primary" />
                <div>
                  <p className="text-sm font-semibold">Güvenli Ödeme</p>
                  <p className="text-xs text-muted-foreground">SSL Korumalı</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Related Products */}
        <div className="mt-12">
          <h2 className="mb-6">Benzer Ürünler</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {relatedProducts.map((item) => (
              <Card key={item.id} className="border-0 shadow-md hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="p-4">
                  <div className="aspect-square rounded-xl overflow-hidden mb-3 bg-muted">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <h4 className="font-semibold text-sm mb-2 line-clamp-2">{item.name}</h4>
                  <p className="text-primary font-bold">₺{item.price}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}