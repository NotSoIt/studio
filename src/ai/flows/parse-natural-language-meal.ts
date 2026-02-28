'use server';
/**
 * @fileOverview A flow for parsing natural language meal descriptions into structured food items.
 *
 * - parseNaturalLanguageMeal - A function that handles the natural language meal parsing process.
 * - NaturalLanguageMealInput - The input type for the parseNaturalLanguageMeal function.
 * - NaturalLanguageMealOutput - The return type for the parseNaturalLanguageMeal function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Input Schema
const NaturalLanguageMealInputSchema = z.object({
  mealDescription: z.string().describe('A natural language description of a meal.'),
});
export type NaturalLanguageMealInput = z.infer<typeof NaturalLanguageMealInputSchema>;

// Food Item Schema
const FoodItemSchema = z.object({
  foodName: z.string().describe('The name of the food item.'),
  estimatedQuantity: z.string().describe('The estimated quantity or portion size of the food item.'),
});

// Output Schema
const NaturalLanguageMealOutputSchema = z.object({
  parsedItems: z.array(FoodItemSchema).describe('An array of parsed food items with their estimated quantities.'),
});
export type NaturalLanguageMealOutput = z.infer<typeof NaturalLanguageMealOutputSchema>;

/**
 * Parses a natural language meal description into a structured list of food items with estimated quantities.
 * @param input The natural language meal description.
 * @returns A promise that resolves to an object containing an array of parsed food items.
 */
export async function parseNaturalLanguageMeal(
  input: NaturalLanguageMealInput
): Promise<NaturalLanguageMealOutput> {
  return parseNaturalLanguageMealFlow(input);
}

// Genkit Prompt Definition
const mealParserPrompt = ai.definePrompt({
  name: 'mealParserPrompt',
  input: {schema: NaturalLanguageMealInputSchema},
  output: {schema: NaturalLanguageMealOutputSchema},
  prompt: `You are an expert in nutritional data analysis. Your task is to accurately parse a natural language meal description into a structured JSON format.

Identify each distinct food item mentioned in the description along with its estimated quantity or portion size. The estimated quantity should capture how the user described it (e.g., "medium bowl", "handful", "splash", "1 cup").

Output your response as a JSON object with a single key 'parsedItems', which contains an array of objects. Each object in this array must have two keys: 'foodName' for the identified food item and 'estimatedQuantity' for its associated quantity description.

Example:
Input: "I had a medium bowl of oatmeal with a handful of blueberries and a splash of almond milk."
Output:
{
  "parsedItems": [
    {
      "foodName": "oatmeal",
      "estimatedQuantity": "medium bowl"
    },
    {
      "foodName": "blueberries",
      "estimatedQuantity": "handful"
    },
    {
      "foodName": "almond milk",
      "estimatedQuantity": "splash"
    }
  ]
}

Now, parse the following meal description:
{{{mealDescription}}}`,
});

// Genkit Flow Definition
const parseNaturalLanguageMealFlow = ai.defineFlow(
  {
    name: 'parseNaturalLanguageMealFlow',
    inputSchema: NaturalLanguageMealInputSchema,
    outputSchema: NaturalLanguageMealOutputSchema,
  },
  async (input) => {
    const {output} = await mealParserPrompt(input);
    if (!output) {
      throw new Error('Failed to parse meal description: LLM returned no output.');
    }
    return output;
  }
);
