import { Card, CardContent } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { Send, Smile, Paperclip, User } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar";
import { Badge } from "../components/ui/badge";

export default function LiveSupport() {
  const conversations = [
    { id: 1, name: "Destek Ekibi", lastMessage: "Size nasıl yardımcı olabilirim?", time: "Şimdi", unread: 0, online: true },
    { id: 2, name: "Ahmet (Veteriner)", lastMessage: "Teşekkürler, başka sorunuz var mı?", time: "2 saat önce", unread: 0, online: false }
  ];
  
  const messages = [
    { id: 1, sender: "support", text: "Merhaba! PawTrack destek ekibine hoş geldiniz. Size nasıl yardımcı olabilirim?", time: "14:23", avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop" },
    { id: 2, sender: "user", text: "Merhaba, aşı hatırlatmalarını nasıl ayarlayabilirim?", time: "14:25" },
    { id: 3, sender: "support", text: "Tabii ki yardımcı olabilirim! Aşı hatırlatmaları için şu adımları izlemeniz gerekiyor:", time: "14:26", avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop" },
    { id: 4, sender: "support", text: "1. Evcil hayvanınızın profiline gidin\n2. 'Aşı Takvimi' sekmesine tıklayın\n3. 'Aşı Ekle' butonuna basın\n4. Aşı bilgilerini ve hatırlatma tarihini girin", time: "14:26", avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop" },
    { id: 5, sender: "user", text: "Çok teşekkürler! Anladım.", time: "14:28" }
  ];
  
  const quickReplies = [
    "Aşı hatırlatması nasıl ayarlanır?",
    "Veteriner randevusu nasıl eklenir?",
    "Hesap ayarları nerede?",
    "Abonelik planları"
  ];
  
  return (
    <div className="p-5 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="mb-2">Canlı Destek</h1>
          <p className="text-muted-foreground">Size yardımcı olmak için buradayız</p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Conversations List */}
          <Card className="border-0 shadow-md lg:col-span-1">
            <CardContent className="p-4">
              <h3 className="font-semibold mb-4">Konuşmalar</h3>
              <div className="space-y-2">
                {conversations.map((conv) => (
                  <button
                    key={conv.id}
                    className={`w-full p-3 rounded-xl text-left transition-colors ${
                      conv.id === 1 ? "bg-primary/10" : "hover:bg-muted"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="relative">
                        <Avatar className="h-10 w-10">
                          <AvatarImage src={`https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop`} />
                          <AvatarFallback>DS</AvatarFallback>
                        </Avatar>
                        {conv.online && (
                          <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 rounded-full border-2 border-card"></div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <h4 className="font-semibold text-sm truncate">{conv.name}</h4>
                          <span className="text-xs text-muted-foreground">{conv.time}</span>
                        </div>
                        <p className="text-xs text-muted-foreground truncate">{conv.lastMessage}</p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>
          
          {/* Chat Window */}
          <Card className="border-0 shadow-md lg:col-span-3">
            <CardContent className="p-0 flex flex-col h-[600px]">
              {/* Chat Header */}
              <div className="p-4 border-b border-border flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <Avatar>
                      <AvatarImage src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop" />
                      <AvatarFallback>DS</AvatarFallback>
                    </Avatar>
                    <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 rounded-full border-2 border-card"></div>
                  </div>
                  <div>
                    <h3 className="font-semibold">Destek Ekibi</h3>
                    <p className="text-xs text-muted-foreground flex items-center gap-1">
                      <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                      Çevrimiçi • Ortalama yanıt: 2 dakika
                    </p>
                  </div>
                </div>
                <Badge variant="secondary">Destek</Badge>
              </div>
              
              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex gap-3 ${message.sender === "user" ? "flex-row-reverse" : "flex-row"}`}
                  >
                    {message.sender === "support" && (
                      <Avatar className="h-8 w-8 flex-shrink-0">
                        <AvatarImage src={message.avatar} />
                        <AvatarFallback>DS</AvatarFallback>
                      </Avatar>
                    )}
                    {message.sender === "user" && (
                      <Avatar className="h-8 w-8 flex-shrink-0">
                        <AvatarImage src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop" />
                        <AvatarFallback>
                          <User className="h-4 w-4" />
                        </AvatarFallback>
                      </Avatar>
                    )}
                    <div className={`flex flex-col ${message.sender === "user" ? "items-end" : "items-start"}`}>
                      <div
                        className={`max-w-md px-4 py-2 rounded-2xl ${
                          message.sender === "user"
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted"
                        }`}
                      >
                        <p className="text-sm whitespace-pre-wrap">{message.text}</p>
                      </div>
                      <span className="text-xs text-muted-foreground mt-1">{message.time}</span>
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Quick Replies */}
              <div className="px-4 py-2 border-t border-border">
                <div className="flex flex-wrap gap-2">
                  {quickReplies.map((reply, index) => (
                    <button
                      key={index}
                      className="px-3 py-1 rounded-full text-xs bg-muted hover:bg-muted/70 transition-colors"
                    >
                      {reply}
                    </button>
                  ))}
                </div>
              </div>
              
              {/* Message Input */}
              <div className="p-4 border-t border-border">
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="icon" className="rounded-xl flex-shrink-0">
                    <Paperclip className="h-5 w-5" />
                  </Button>
                  <Button variant="ghost" size="icon" className="rounded-xl flex-shrink-0">
                    <Smile className="h-5 w-5" />
                  </Button>
                  <Input 
                    placeholder="Mesajınızı yazın..." 
                    className="rounded-xl"
                  />
                  <Button size="icon" className="rounded-xl flex-shrink-0">
                    <Send className="h-5 w-5" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
