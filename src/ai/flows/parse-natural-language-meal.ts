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
  weightGrams: z.number().optional().describe('The weight in grams if explicitly mentioned or clearly implied (e.g., "200g of chicken").'),
});

// Output Schema
const NaturalLanguageMealOutputSchema = z.object({
  parsedItems: z.array(FoodItemSchema).describe('An array of parsed food items with their estimated quantities and optional weight in grams.'),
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

Identify each distinct food item mentioned in the description along with its estimated quantity or portion size. 
- The 'estimatedQuantity' should capture how the user described it (e.g., "medium bowl", "handful", "splash", "1 cup").
- If the user explicitly mentions a weight in grams (e.g., "200g", "two hundred grams"), extract it into 'weightGrams'.

Output your response as a JSON object with a single key 'parsedItems', which contains an array of objects.

Example:
Input: "I had a medium bowl of oatmeal and 150g of blueberries."
Output:
{
  "parsedItems": [
    {
      "foodName": "oatmeal",
      "estimatedQuantity": "medium bowl"
    },
    {
      "foodName": "blueberries",
      "estimatedQuantity": "150g",
      "weightGrams": 150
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
