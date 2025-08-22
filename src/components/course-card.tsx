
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
import Link from "next/link";

interface CourseCardProps {
  title: string;
  description: string;
  price: string;
  link?: string;
}

export function CourseCard({
  title,
  description,
  price,
  link,
}: CourseCardProps) {
  const cardContent = (
    <Card className="flex h-full transform flex-col overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-xl bg-white">
      <CardContent className="flex-1 p-6">
        <CardTitle className="font-headline text-xl">{title}</CardTitle>
        <CardDescription className="mt-2">{description}</CardDescription>
      </CardContent>
      <CardFooter className="flex items-center justify-between p-6 pt-0">
        <p className="font-headline text-2xl font-bold text-primary">
          {price}
        </p>
        <Button>
          <Tag className="mr-2 h-4 w-4" /> En savoir +
        </Button>
      </CardFooter>
    </Card>
  );

  if (link) {
    return (
      <Link href={link} target="_blank" rel="noopener noreferrer" className="h-full">
        {cardContent}
      </Link>
    );
  }

  return cardContent;
}
