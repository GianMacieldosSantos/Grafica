import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { LucideIcon } from "lucide-react";

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  image: string;
  onLearnMore?: () => void;
}

export default function ServiceCard({
  icon: Icon,
  title,
  description,
  image,
  onLearnMore,
}: ServiceCardProps) {
  return (
    <Card className="overflow-hidden hover-elevate transition-all duration-300 hover:shadow-lg">
      <div className="aspect-[4/3] overflow-hidden">
        <img
          src={image}
          alt={title}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
        />
      </div>
      <CardHeader className="gap-2 pb-4">
        <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center">
          <Icon className="h-6 w-6 text-primary" />
        </div>
        <CardTitle className="text-xl" data-testid={`text-service-${title.toLowerCase().replace(/\s+/g, "-")}`}>
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">{description}</p>
      </CardContent>
      <CardFooter>
        <Button
          variant="ghost"
          className="w-full"
          onClick={onLearnMore}
          data-testid={`button-saiba-mais-${title.toLowerCase().replace(/\s+/g, "-")}`}
        >
          Saiba Mais
        </Button>
      </CardFooter>
    </Card>
  );
}
