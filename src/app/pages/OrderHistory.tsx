import { Card, CardContent } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { StatusBadge } from "../components/StatusBadge";
import { Search, ChevronDown } from "lucide-react";
import { Tabs, TabsList, TabsTrigger } from "../components/ui/tabs";

export default function OrderHistory() {
  const orders = [
    {
      id: "#ORD-2026-0421",
      date: "2 Nisan 2026",
      product: "Royal Canin Golden Retriever Adult - 12kg",
      quantity: 1,
      price: "₺1,250",
      status: "delivered" as const,
      image: "https://images.unsplash.com/photo-1684882726821-2999db517441?w=100&h=100&fit=crop"
    },
    {
      id: "#ORD-2026-0315",
      date: "15 Mart 2026",
      product: "Acana Heritage Free-Run Poultry - 11.4kg",
      quantity: 2,
      price: "₺3,700",
      status: "delivered" as const,
      image: "https://images.unsplash.com/photo-1774797405308-5e178619b5ff?w=100&h=100&fit=crop"
    },
    {
      id: "#ORD-2026-0401",
      date: "1 Nisan 2026",
      product: "Hills Science Plan Adult - 14kg",
      quantity: 1,
      price: "₺1,150",
      status: "shipping" as const,
      image: "https://images.unsplash.com/photo-1596854331442-3cf47265cefb?w=100&h=100&fit=crop"
    },
    {
      id: "#ORD-2026-0405",
      date: "5 Nisan 2026",
      product: "Orijen Original Dog Food - 11.4kg",
      quantity: 1,
      price: "₺2,150",
      status: "preparing" as const,
      image: "https://images.unsplash.com/photo-1684882726821-2999db517441?w=100&h=100&fit=crop"
    }
  ];
  
  const totalSpent = orders.reduce((sum, order) => sum + parseInt(order.price.replace(/[₺,]/g, "")), 0);
  
  return (
    <div className="p-5 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="mb-2">Sipariş Geçmişi</h1>
          <p className="text-muted-foreground">Tüm siparişlerinizi görüntüleyin</p>
        </div>
        
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="border-0 shadow-md">
            <CardContent className="p-6">
              <p className="text-sm text-muted-foreground mb-1">Toplam Sipariş</p>
              <p className="text-3xl font-bold">{orders.length}</p>
            </CardContent>
          </Card>
          
          <Card className="border-0 shadow-md">
            <CardContent className="p-6">
              <p className="text-sm text-muted-foreground mb-1">Toplam Harcama</p>
              <p className="text-3xl font-bold text-primary">₺{totalSpent.toLocaleString()}</p>
            </CardContent>
          </Card>
          
          <Card className="border-0 shadow-md">
            <CardContent className="p-6">
              <p className="text-sm text-muted-foreground mb-1">Aktif Siparişler</p>
              <p className="text-3xl font-bold text-secondary">2</p>
            </CardContent>
          </Card>
        </div>
        
        {/* Filters */}
        <div className="mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Sipariş ara..." 
                className="pl-10 rounded-xl"
              />
            </div>
            
            <Tabs defaultValue="all">
              <TabsList>
                <TabsTrigger value="all">Tümü</TabsTrigger>
                <TabsTrigger value="preparing">Hazırlanıyor</TabsTrigger>
                <TabsTrigger value="shipping">Kargoda</TabsTrigger>
                <TabsTrigger value="delivered">Teslim Edildi</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        </div>
        
        {/* Orders List */}
        <div className="space-y-4">
          {orders.map((order) => (
            <Card key={order.id} className="border-0 shadow-md">
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="w-24 h-24 rounded-xl overflow-hidden bg-muted flex-shrink-0">
                    <img 
                      src={order.image}
                      alt={order.product}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">{order.id} • {order.date}</p>
                        <h3 className="font-semibold mb-1">{order.product}</h3>
                        <p className="text-sm text-muted-foreground">Adet: {order.quantity}</p>
                      </div>
                      <div className="text-right">
                        <StatusBadge status={order.status}>
                          {order.status === "delivered" && "Teslim Edildi"}
                          {order.status === "shipping" && "Kargoda"}
                          {order.status === "preparing" && "Hazırlanıyor"}
                        </StatusBadge>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between pt-4 border-t border-border">
                      <p className="text-lg font-bold text-primary">{order.price}</p>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" className="rounded-lg">
                          Detayları Gör
                        </Button>
                        <Button size="sm" className="rounded-lg">
                          Tekrar Sipariş Ver
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
