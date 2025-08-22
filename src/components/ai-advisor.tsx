"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getCourseRecommendationAction } from "@/app/actions";
import { BrainCircuit, Sparkles, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  interests: z
    .string()
    .min(10, "Veuillez décrire vos intérêts plus en détail."),
  goals: z
    .string()
    .min(10, "Veuillez décrire vos objectifs plus en détail."),
});

export function AIAdvisor() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      interests: "",
      goals: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    setResult(null);
    try {
      const response = await getCourseRecommendationAction(values);
      if (response.error) {
        toast({
          variant: "destructive",
          title: "Une erreur est survenue",
          description: response.error,
        });
      } else {
        setResult(response.courseRecommendations);
      }
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Une erreur est survenue",
        description: "Impossible d'obtenir la recommandation. Veuillez réessayer.",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card className="w-full max-w-4xl mx-auto overflow-hidden shadow-lg bg-gray-50">
      <CardHeader className="text-center p-8">
        <BrainCircuit className="mx-auto h-12 w-12 text-primary" />
        <CardTitle className="font-headline text-3xl mt-4">
          Conseiller de cours IA
        </CardTitle>
        <CardDescription className="text-lg mt-2 text-muted-foreground">
          Laissez notre IA trouver le cours parfait pour correspondre à votre ambition.
        </CardDescription>
      </CardHeader>
      <CardContent className="p-8">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <FormField
                control={form.control}
                name="interests"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-lg font-headline">
                      Vos intérêts
                    </FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="ex: marketing des médias sociaux, création de communautés, design graphique, SEO..."
                        className="resize-none h-32 bg-white"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="goals"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-lg font-headline">
                      Vos objectifs
                    </FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="ex: lancer une boutique en ligne, devenir un spécialiste du marketing indépendant, développer ma chaîne YouTube..."
                        className="resize-none h-32 bg-white"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <div className="flex justify-center">
              <Button type="submit" size="lg" disabled={loading}>
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Génération...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-5 w-5" />
                    Obtenir ma recommandation
                  </>
                )}
              </Button>
            </div>
          </form>
        </Form>
        {result && (
          <Card className="mt-8 bg-white border-primary/20 shadow-sm">
            <CardHeader>
              <CardTitle className="font-headline text-xl flex items-center">
                <Sparkles className="h-5 w-5 mr-2 text-primary" />
                Votre recommandation personnalisée
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="whitespace-pre-wrap">{result}</p>
            </CardContent>
          </Card>
        )}
      </CardContent>
    </Card>
  );
}
