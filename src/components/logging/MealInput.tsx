"use client";

import { useState } from "react";
import { parseNaturalLanguageMeal } from "@/ai/flows/parse-natural-language-meal";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Sparkles, Loader2, Send } from "lucide-react";
import { estimateNutrition, FoodEntry } from "@/app/lib/nutrition-utils";

interface MealInputProps {
  onItemsParsed: (entries: FoodEntry[]) => void;
}

export function MealInput({ onItemsParsed }: MealInputProps) {
  const [description, setDescription] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleParse = async () => {
    if (!description.trim()) return;
    
    setIsLoading(true);
    try {
      const result = await parseNaturalLanguageMeal({ mealDescription: description });
      const newEntries: FoodEntry[] = result.parsedItems.map((item) => {
        const nutrition = estimateNutrition(item.foodName, item.estimatedQuantity, item.weightGrams);
        return {
          id: Math.random().toString(36).substr(2, 9),
          name: item.foodName,
          quantity: item.estimatedQuantity,
          weightGrams: item.weightGrams,
          timestamp: Date.now(),
          ...nutrition
        };
      });
      onItemsParsed(newEntries);
      setDescription("");
    } catch (error) {
      console.error("Parsing failed", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative w-full space-y-3">
      <div className="relative">
        <Textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="I had 200g of chicken breast and a cup of rice..."
          className="min-h-[100px] pr-12 text-base rounded-2xl border-none shadow-sm focus-visible:ring-accent bg-white/80 backdrop-blur-sm"
        />
        <div className="absolute top-2 right-2 text-primary opacity-50">
          <Sparkles className="h-5 w-5" />
        </div>
      </div>
      <div className="flex items-center justify-between gap-2">
        <p className="text-[10px] text-muted-foreground italic px-1">
          * Values are AI-estimated based on portion or weight.
        </p>
        <Button 
          onClick={handleParse} 
          disabled={isLoading || !description.trim()}
          className="rounded-full px-6 font-semibold shadow-md bg-primary hover:bg-primary/90"
        >
          {isLoading ? (
            <Loader2 className="h-4 w-4 animate-spin mr-2" />
          ) : (
            <Send className="h-4 w-4 mr-2" />
          )}
          Analyze Meal
        </Button>
      </div>
    </div>
  );
}
