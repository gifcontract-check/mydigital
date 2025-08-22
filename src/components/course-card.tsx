import Image from "next/image";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tag } from "lucide-react";

interface CourseCardProps {
  title: string;
  description: string;
  price: string;
  imageUrl: string;
  imageHint: string;
}

export function CourseCard({
  title,
  description,
  price,
  imageUrl,
  imageHint,
}: CourseCardProps) {
  return (
    <Card className="flex h-full transform flex-col overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-xl bg-white">
      <CardHeader className="p-0">
        <Image
          src={imageUrl}
          alt={title}
          width={600}
          height={400}
          className="h-48 w-full object-cover"
          data-ai-hint={imageHint}
        />
      </CardHeader>
      <CardContent className="flex-1 p-6">
        <CardTitle className="font-headline text-xl">{title}</CardTitle>
        <CardDescription className="mt-2">{description}</CardDescription>
      </CardContent>
      <CardFooter className="flex items-center justify-between p-6 pt-0">
        <p className="font-headline text-2xl font-bold text-primary">
          ${price}
        </p>
        <Button>
          <Tag className="mr-2 h-4 w-4" /> S'inscrire
        </Button>
      </CardFooter>
    </Card>
  );
}
