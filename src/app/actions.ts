"use server";

import {
  personalizedCourseRecommendations,
  type PersonalizedCourseRecommendationsInput,
} from "@/ai/flows/course-recommendation";

export async function getCourseRecommendationAction(
  input: PersonalizedCourseRecommendationsInput
): Promise<{ courseRecommendations: string; error: null } | { error: string }> {
  try {
    const result = await personalizedCourseRecommendations(input);
    return { ...result, error: null };
  } catch (e: unknown) {
    const error = e instanceof Error ? e.message : "An unknown error occurred.";
    console.error(error);
    return { error };
  }
}
