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
    .min(10, "Please describe your interests in a bit more detail."),
  goals: z
    .string()
    .min(10, "Please describe your goals in a bit more detail."),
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
          title: "An error occurred",
          description: response.error,
        });
      } else {
        setResult(response.courseRecommendations);
      }
    } catch (error) {
      toast({
        variant: "destructive",
        title: "An error occurred",
        description: "Could not get recommendation. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card className="w-full max-w-4xl mx-auto overflow-hidden shadow-lg">
      <CardHeader className="bg-primary/5 text-center p-8">
        <BrainCircuit className="mx-auto h-12 w-12 text-primary" />
        <CardTitle className="font-headline text-3xl mt-4">
          AI-Powered Course Advisor
        </CardTitle>
        <CardDescription className="text-lg mt-2">
          Let our AI find the perfect course to match your ambition.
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
                      Your Interests
                    </FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., social media marketing, building communities, graphic design, SEO..."
                        className="resize-none h-32"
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
                      Your Goals
                    </FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., launch an online store, become a freelance marketer, grow my YouTube channel..."
                        className="resize-none h-32"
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
                    Generating...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-5 w-5" />
                    Get My Recommendation
                  </>
                )}
              </Button>
            </div>
          </form>
        </Form>
        {result && (
          <Card className="mt-8 bg-background border-primary shadow-sm">
            <CardHeader>
              <CardTitle className="font-headline text-xl flex items-center">
                <Sparkles className="h-5 w-5 mr-2 text-primary" />
                Your Personalized Recommendation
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
