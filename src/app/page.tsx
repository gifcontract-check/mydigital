
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CourseCard } from "@/components/course-card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

import {
  Rocket,
  Target,
  BrainCircuit,
  Award,
  Users,
  Star,
  HelpCircle,
} from "lucide-react";

const courses = [
  {
    title: "Manuel Action Marketing - Formation Complète + Groupe privé",
    description:
      "Formation pratique pour concevoir/déployer des actions marketing efficaces.",
    price: "97.99€",
    link: "https://shop.beacons.ai/my.digital/388469a8-ed20-4f3a-99aa-b394032412ed?pageViewSource=lib_view&referrer=https%3A%2F%2Fbeacons.ai%2Fmy.digital%2Fproduit&show_back_button=true",
  },
  {
    title: "CRÉER ET VENDRE UN PRODUIT DIGITAL + Accompagnement Privé",
    description:
      "De l'idée à la première vente : la méthode claire et sans détour.",
    price: "59.90€",
    link: "https://shop.beacons.ai/my.digital/34ef6680-771e-4b05-ad48-59ae78e745ca?pageViewSource=lib_view&referrer=https%3A%2F%2Fbeacons.ai%2Fmy.digital%2Fproduit&show_back_button=true",
  },
  {
    title: "📘 E-book 2.0 – Comprendre ce qu'est l'AMH : Le business digital clé en main",
    description: "Le guide complet pour comprendre la formation AMH",
    price: "0€",
    link: "https://shop.beacons.ai/my.digital/2c7e9130-040b-4e24-9863-a97ae17c2466?pageViewSource=lib_view&referrer=https%3A%2F%2Fbeacons.ai%2Fmy.digital%2Fproduit&show_back_button=true",
  },
  {
    title: "📘 Lexique du Marketing Digital",
    description: "50 définitions claires, simples et utiles pour enfin comprendre les bases du marketing digital.",
    price: "0€",
    link: "https://shop.beacons.ai/my.digital/dec78112-a424-4c54-8a5c-dfd22d77abfb?pageViewSource=lib_view&referrer=https%3A%2F%2Fbeacons.ai%2Fmy.digital%2Fproduit&show_back_button=true",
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

const testimonials = [
  {
    name: 'SL',
    quote: 'Ce n\'était pas seulement un cours; c\'était une transformation de carrière. Les stratégies sont pratiques, puissantes et livrées avec une passion vraiment contagieuse.',
  },
  {
    name: 'MB',
    quote: 'J\'ai pu lancer ma boutique en quelques semaines et réaliser mes premières ventes plus rapidement que je ne l\'aurais jamais imaginé. Le contenu est de premier ordre.',
  },
  {
    name: 'JP',
    quote: 'Les modules sur la création d\'audience et la monétisation étaient de pures pépites d\'or. Mon audience a doublé et j\'ai décroché mes premiers partenariats de marque.',
  },
  {
    name: 'AD',
    quote: 'Exceptionnel ! J\'ai appris plus en quelques semaines qu\'en des mois de recherches personnelles. Hautement recommandé pour quiconque est sérieux au sujet du commerce en ligne.',
  },
  {
    name: 'CG',
    quote: 'La clarté et la profondeur du contenu sont inégalées. Chaque leçon est une étape concrète vers le succès. J\'ai enfin la confiance nécessaire pour développer mon projet.',
  },
  {
    name: 'NT',
    quote: 'Le soutien de la communauté est un véritable plus. Échanger avec d\'autres entrepreneurs qui partagent les mêmes défis est incroyablement motivant.',
  },
  {
    name: 'EF',
    quote: 'Le cours sur le marketing digital a complètement changé ma perspective. Les résultats ont été presque immédiats. Une formation indispensable.',
  },
  {
    name: 'LH',
    quote: 'Simple, direct et incroyablement efficace. J\'ai pu appliquer les concepts dès le premier jour et voir un impact direct sur mon activité.',
  },
  {
    name: 'SO',
    quote: 'Je suis passé de zéro connaissance en e-commerce à une boutique rentable en moins de trois mois. Je ne peux que recommander.',
  }
]

const faqs = [
    {
      question: "À qui s'adressent ces cours ?",
      answer: "Nos cours s'adressent à toute personne souhaitant réussir dans le monde numérique : entrepreneurs, spécialistes du marketing, créateurs de contenu, freelances et étudiants. Que vous soyez débutant ou que vous cherchiez à approfondir vos connaissances, vous trouverez un cours adapté à vos besoins."
    },
    {
      question: "Ai-je besoin d'une expérience préalable ?",
      answer: "Non ! La plupart de nos cours sont conçus pour être accessibles aux débutants, sans aucun prérequis. Nous vous guidons pas à pas, des concepts fondamentaux aux stratégies avancées."
    },
    {
      question: "Quel type de soutien est offert ?",
      answer: "En vous inscrivant, vous rejoignez notre communauté privée d'entrepreneurs. Vous pourrez y poser des questions, partager vos succès et réseauter avec d'autres étudiants. Vous aurez également accès à des sessions de questions-réponses en direct avec le formateur."
    },
    {
      question: "Y a-t-il une garantie de remboursement ?",
      answer: "Oui, nous offrons une garantie de remboursement de 30 jours, sans poser de questions. Si vous n'êtes pas entièrement satisfait du cours, contactez-nous simplement dans les 30 jours suivant votre achat pour un remboursement complet."
    }
]

const StarRating = ({ rating = 5 }: { rating?: number }) => (
  <div className="flex items-center gap-1 text-yellow-400">
    {Array.from({ length: rating }, (_, i) => (
      <Star key={i} className="h-5 w-5 fill-current" />
    ))}
  </div>
);


export default function Home() {
  return (
    <div className="bg-background text-foreground">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 md:py-32">
        <div className="container mx-auto px-4 text-center">
          <div className="absolute inset-0 -z-10 bg-white [mask-image:radial-gradient(ellipse_at_center,white,transparent_70%)]"></div>
          <h1 className="font-headline text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
            Libérez votre <span className="bg-gradient-to-r from-purple-600 to-blue-400 bg-clip-text text-transparent">Potentiel Numérique</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground md:text-xl">
            Transformez votre ambition en une entreprise en ligne florissante. Nous fournissons les outils, les stratégies et le mentorat pour votre succès.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Button size="lg" className="font-bold" asChild>
              <Link href="#courses">Explorer les cours</Link>
            </Button>
            <Button size="lg" variant="outline" className="font-bold" asChild>
              <Link href="#faq">À propos du formateur</Link>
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
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {courses.map((course) => (
              <CourseCard key={course.title} {...course} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section id="testimonials" className="py-16 sm:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
              Ce que nos étudiants disent
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
              Découvrez comment nous avons transformé des ambitions en réussites.
            </p>
          </div>
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full max-w-6xl mx-auto"
          >
            <CarouselContent>
              {testimonials.map((testimonial, index) => (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-1 h-full">
                    <Card className="bg-gray-50/50 flex flex-col h-full">
                      <CardContent className="p-8 text-center flex-1 flex flex-col justify-center">
                        <StarRating />
                        <blockquote className="mt-4 text-lg font-medium italic">
                          &ldquo;{testimonial.quote}&rdquo;
                        </blockquote>
                        <p className="mt-6 font-headline text-base font-semibold text-primary">
                          - {testimonial.name}
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>
      </section>
      
      {/* FAQ Section */}
      <section id="faq" className="bg-gray-50 py-16 sm:py-24">
        <div className="container mx-auto max-w-4xl px-4">
          <div className="text-center mb-12">
            <HelpCircle className="mx-auto h-12 w-12 text-primary" />
            <h2 className="mt-4 font-headline text-3xl font-bold tracking-tight sm:text-4xl">
              Questions Fréquemment Posées
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
              Vous avez des questions ? Nous avons les réponses.
            </p>
          </div>
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
                <AccordionItem value={`item-${index}`} key={index}>
                    <AccordionTrigger className="font-headline text-lg font-semibold text-left">{faq.question}</AccordionTrigger>
                    <AccordionContent className="text-base text-muted-foreground">
                    {faq.answer}
                    </AccordionContent>
                </AccordionItem>
            ))}
            </Accordion>
        </div>
      </section>
    </div>
  );
}
