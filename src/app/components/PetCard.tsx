import { Link } from "react-router";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Calendar } from "lucide-react";

interface PetCardProps {
  id: string;
  name: string;
  breed: string;
  age: string;
  image: string;
  nextAppointment?: string;
}

export function PetCard({ id, name, breed, age, image, nextAppointment }: PetCardProps) {
  return (
    <Link to={`/pet/${id}`}>
      <Card className="overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer group">
        <div className="aspect-square overflow-hidden">
          <img 
            src={image} 
            alt={name} 
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
        </div>
        <CardContent className="p-5">
          <h3 className="font-bold text-lg mb-1">{name}</h3>
          <p className="text-sm text-muted-foreground mb-3">{breed} • {age}</p>
          {nextAppointment && (
            <Badge variant="secondary" className="gap-1.5">
              <Calendar className="h-3 w-3" />
              {nextAppointment}
            </Badge>
          )}
        </CardContent>
      </Card>
    </Link>
  );
}
