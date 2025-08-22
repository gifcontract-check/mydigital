import { Button } from "@/components/ui/button";
import { CourseCard } from "@/components/course-card";
import { AIAdvisor } from "@/components/ai-advisor";
import { Card, CardContent } from "@/components/ui/card";
import {
  Rocket,
  Target,
  BrainCircuit,
  Award,
  Users,
} from "lucide-react";
import Image from 'next/image';

const courses = [
  {
    title: "Maîtrise du Marketing Digital",
    description:
      "Maîtrisez le SEO, les médias sociaux et le marketing de contenu pour dominer l'espace en ligne.",
    price: "499",
    imageUrl: "https://placehold.co/600x400.png",
    imageHint: "digital marketing abstract"
  },
  {
    title: "Empire E-commerce",
    description:
      "Créez et développez une boutique en ligne réussie à partir de zéro. Apprenez le sourcing de produits, le branding et les tunnels de vente.",
    price: "699",
    imageUrl: "https://placehold.co/600x400.png",
    imageHint: "ecommerce online store"
  },
  {
    title: "Le Plan du Créateur de Contenu",
    description:
      "Créez du contenu convaincant qui développe une audience et génère des revenus. Pour les blogueurs, YouTubers et influenceurs.",
    price: "349",
    imageUrl: "https://placehold.co/600x400.png",
    imageHint: "content creation video"
  },
];

const features = [
  {
    icon: <Target className="h-8 w-8 text-primary" />,
    title: "Stratégies axées sur les résultats",
    description:
      "Nos cours sont remplis d'étapes concrètes, pas seulement de théorie, pour vous obtenir des résultats concrets.",
  },
  {
    icon: <BrainCircuit className="h-8 w-8 text-primary" />,
    title: "Connaissances de pointe",
    description:
      "Restez à la pointe avec les dernières tendances et les derniers outils du monde numérique.",
  },
  {
    icon: <Award className="h-8 w-8 text-primary" />,
    title: "Instruction d'expert",
    description:
      "Apprenez d'un professionnel chevronné ayant une expérience avérée de la réussite en ligne.",
  },
  {
    icon: <Users className="h-8 w-8 text-primary" />,
    title: "Soutien de la communauté",
    description:
      "Rejoignez un réseau d'entrepreneurs ambitieux et obtenez le soutien dont vous avez besoin pour prospérer.",
  },
];

export default function Home() {
  return (
    <div className="bg-background text-foreground">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 md:py-32">
        <div className="container mx-auto px-4 text-center">
          <div className="absolute inset-0 -z-10 bg-white [mask-image:radial-gradient(ellipse_at_center,white,transparent_70%)]"></div>
          <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
            Libérez votre <span className="bg-gradient-to-r from-purple-600 to-blue-400 bg-clip-text text-transparent">Potentiel Numérique</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground md:text-xl">
            Transformez votre ambition en une entreprise en ligne florissante. Nous fournissons les outils, les stratégies et le mentorat pour votre succès.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Button size="lg" className="font-bold">
              Explorer les cours
            </Button>
            <Button size="lg" variant="outline" className="font-bold">
              À propos du formateur
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 sm:py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => (
              <div key={index} className="flex flex-col items-center text-center">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  {feature.icon}
                </div>
                <h3 className="font-headline text-xl font-semibold">
                  {feature.title}
                </h3>
                <p className="mt-2 text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Courses Section */}
      <section id="courses" className="bg-gray-50 py-16 sm:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
              Nos formations phares
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
              Des plans étape par étape pour construire votre empire en ligne.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {courses.map((course) => (
              <CourseCard key={course.title} {...course} />
            ))}
          </div>
        </div>
      </section>

      {/* AI Advisor Section */}
      <section id="ai-advisor" className="py-16 sm:py-24">
        <div className="container mx-auto px-4">
          <AIAdvisor />
        </div>
      </section>

      {/* Testimonial Section */}
       <section className="py-16 sm:py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <Card className="overflow-hidden bg-background">
            <CardContent className="p-8 md:p-12">
              <div className="flex flex-col items-center text-center">
                <Image
                  src="https://placehold.co/100x100.png"
                  alt="Auteur du témoignage"
                  width={100}
                  height={100}
                  className="mb-4 rounded-full border-4 border-primary/20"
                  data-ai-hint="portrait person"
                />
                <blockquote className="max-w-3xl text-xl font-medium italic md:text-2xl">
                  &ldquo;Ce n'était pas seulement un cours; c'était une transformation de carrière. Les stratégies sont pratiques, puissantes et livrées avec une passion vraiment contagieuse.&rdquo;
                </blockquote>
                <p className="mt-4 font-headline text-lg font-semibold text-primary">
                  - Alex Johnson, Fondateur de Nova Digital
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 text-center sm:py-24">
        <div className="container mx-auto px-4">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
            Prêt à construire votre avenir ?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Votre voyage vers le succès numérique commence maintenant. Construisons-le ensemble.
          </p>
          <div className="mt-8">
            <Button size="lg" className="font-bold text-lg px-8 py-6">
              Commencez votre voyage aujourd'hui
              <Rocket className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
