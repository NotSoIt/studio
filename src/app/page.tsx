
"use client";

import { useState, useEffect } from "react";
import { UserProfile, calculateBMR, calculateDailyBudget, FoodEntry } from "@/app/lib/nutrition-utils";
import { NutrientRing } from "@/components/dashboard/NutrientRing";
import { MacroBreakdown } from "@/components/dashboard/MacroBreakdown";
import { MealInput } from "@/components/logging/MealInput";
import { MealEntryItem } from "@/components/logging/MealEntryItem";
import { Settings, LayoutDashboard, History, Salad, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function Home() {
  // Default profile
  const [profile, setProfile] = useState<UserProfile>({
    weight: 70,
    height: 175,
    age: 28,
    gender: 'male',
    activityLevel: 1.2
  });

  const [meals, setMeals] = useState<FoodEntry[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const savedProfile = localStorage.getItem('ns_profile');
    if (savedProfile) setProfile(JSON.parse(savedProfile));
    const savedMeals = localStorage.getItem('ns_meals');
    if (savedMeals) setMeals(JSON.parse(savedMeals));
  }, []);

  useEffect(() => {
    if (mounted) {
      localStorage.setItem('ns_profile', JSON.stringify(profile));
    }
  }, [profile, mounted]);

  useEffect(() => {
    if (mounted) {
      localStorage.setItem('ns_meals', JSON.stringify(meals));
    }
  }, [meals, mounted]);

  if (!mounted) return null;

  const bmr = calculateBMR(profile);
  const budget = calculateDailyBudget(bmr, profile.activityLevel);
  
  const totals = meals.reduce((acc, meal) => ({
    calories: acc.calories + meal.calories,
    protein: acc.protein + meal.protein,
    carbs: acc.carbs + meal.carbs,
    fats: acc.fats + meal.fats,
  }), { calories: 0, protein: 0, carbs: 0, fats: 0 });

  const targets = {
    protein: Math.round((budget * 0.3) / 4), // 30% protein
    carbs: Math.round((budget * 0.4) / 4),   // 40% carbs
    fats: Math.round((budget * 0.3) / 9),    // 30% fats
  };

  const addParsedEntries = (entries: FoodEntry[]) => {
    setMeals(prev => [...entries, ...prev]);
  };

  const updateEntry = (id: string, updates: Partial<FoodEntry>) => {
    setMeals(prev => prev.map(m => m.id === id ? { ...m, ...updates } : m));
  };

  const deleteEntry = (id: string) => {
    setMeals(prev => prev.filter(m => m.id !== id));
  };

  return (
    <div className="min-h-screen bg-background pb-24 md:pb-0 md:pl-20">
      {/* Sidebar / Desktop Nav */}
      <nav className="fixed bottom-0 left-0 right-0 h-20 bg-white/80 backdrop-blur-md border-t border-border z-50 flex items-center justify-around md:top-0 md:left-0 md:bottom-0 md:w-20 md:flex-col md:border-t-0 md:border-r md:h-full">
        <div className="hidden md:flex flex-col items-center gap-2 mb-auto pt-6 text-primary">
          <Salad className="h-8 w-8" />
        </div>
        <Button variant="ghost" size="icon" className="text-primary md:hover:bg-primary/10">
          <LayoutDashboard className="h-6 w-6" />
        </Button>
        <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary md:hover:bg-primary/10">
          <History className="h-6 w-6" />
        </Button>
        <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary md:hover:bg-primary/10">
          <Trophy className="h-6 w-6" />
        </Button>
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary md:mt-auto md:mb-6">
              <Settings className="h-6 w-6" />
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-[350px] rounded-3xl">
            <DialogHeader>
              <DialogTitle className="font-headline text-2xl">Profile Settings</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 pt-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase text-muted-foreground">Weight (kg)</label>
                  <Input type="number" value={profile.weight} onChange={e => setProfile({...profile, weight: Number(e.target.value)})} />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase text-muted-foreground">Height (cm)</label>
                  <Input type="number" value={profile.height} onChange={e => setProfile({...profile, height: Number(e.target.value)})} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase text-muted-foreground">Age</label>
                  <Input type="number" value={profile.age} onChange={e => setProfile({...profile, age: Number(e.target.value)})} />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase text-muted-foreground">Gender</label>
                  <Select value={profile.gender} onValueChange={(val: 'male' | 'female') => setProfile({...profile, gender: val})}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="male">Male</SelectItem>
                      <SelectItem value="female">Female</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="p-4 bg-muted rounded-2xl">
                <p className="text-xs text-muted-foreground uppercase font-bold mb-1">Estimated Daily Budget</p>
                <p className="text-2xl font-headline font-bold text-primary">{budget} kcal</p>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </nav>

      <main className="max-w-4xl mx-auto p-6 md:p-10 space-y-8">
        <header className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-headline font-bold text-foreground">NutraSnap AI</h1>
            <p className="text-muted-foreground text-sm">Fuel your journey with intelligence.</p>
          </div>
          <div className="h-12 w-12 rounded-2xl bg-primary flex items-center justify-center text-white shadow-lg shadow-primary/20">
             <Salad className="h-6 w-6" />
          </div>
        </header>

        {/* Top Summary Cards */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          <div className="bg-white p-8 rounded-[2rem] shadow-sm flex flex-col items-center justify-between h-full border border-border/50">
            <h2 className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground mb-6">Calorie Progress</h2>
            <div className="w-full max-w-[220px] mx-auto">
              <NutrientRing current={totals.calories} total={budget} />
            </div>
          </div>
          
          <div className="bg-white p-8 rounded-[2rem] shadow-sm flex flex-col justify-between h-full gap-8 border border-border/50">
            <div>
              <h2 className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground mb-6">Macro Breakdown</h2>
              <MacroBreakdown 
                protein={totals.protein} 
                carbs={totals.carbs} 
                fats={totals.fats} 
                targets={targets} 
              />
            </div>
            
            <div className="flex gap-4">
              <div className="flex-1 bg-primary/5 p-4 rounded-2xl border border-primary/10">
                <span className="block text-[10px] font-bold text-primary/60 uppercase tracking-wider mb-1">Protein %</span>
                <span className="text-2xl font-headline font-bold text-primary">
                  {totals.calories ? Math.round((totals.protein * 4 / totals.calories) * 100) : 0}%
                </span>
              </div>
              <div className="flex-1 bg-chart-3/5 p-4 rounded-2xl border border-chart-3/10">
                <span className="block text-[10px] font-bold text-chart-3/60 uppercase tracking-wider mb-1">Carbs %</span>
                <span className="text-2xl font-headline font-bold text-chart-3">
                  {totals.calories ? Math.round((totals.carbs * 4 / totals.calories) * 100) : 0}%
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Input Box */}
        <section className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="h-6 w-1 bg-primary rounded-full" />
            <h2 className="text-lg font-headline font-bold">Log Your Meal</h2>
          </div>
          <MealInput onItemsParsed={addParsedEntries} />
        </section>

        {/* Entries List */}
        <section className="space-y-4 pb-12">
           <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-6 w-1 bg-primary rounded-full" />
              <h2 className="text-lg font-headline font-bold">Today's Entries</h2>
            </div>
            <span className="text-[10px] font-bold text-muted-foreground px-3 py-1 bg-white border border-border/50 rounded-full shadow-sm uppercase tracking-wider">
              {meals.length} items
            </span>
          </div>
          
          {meals.length === 0 ? (
            <div className="bg-white/40 border-2 border-dashed border-muted p-12 rounded-[2rem] text-center space-y-2">
              <div className="bg-white h-16 w-16 rounded-full flex items-center justify-center mx-auto mb-4 text-muted-foreground border border-border/50 shadow-sm">
                <Salad className="h-8 w-8 opacity-20" />
              </div>
              <p className="text-muted-foreground font-medium">No meals logged today.</p>
              <p className="text-xs text-muted-foreground/60">Try saying "I had two fried eggs and a piece of toast"</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-3">
              {meals.map((entry) => (
                <MealEntryItem 
                  key={entry.id} 
                  entry={entry} 
                  onUpdate={updateEntry} 
                  onDelete={deleteEntry} 
                />
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
