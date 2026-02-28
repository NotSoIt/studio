# **App Name**: NutraSnap AI

## Core Features:

- AI-Powered Meal Logging: Utilizes a natural language processing (LLM) tool to parse unstructured text or voice descriptions of meals (e.g., 'I had a medium bowl of oatmeal with a handful of blueberries') into structured nutritional data, identifying food items and estimating weights.
- Daily Nutritional Dashboard: Presents a clear visual 'Ring' chart displaying calories consumed against the daily budget and a detailed macro-nutrient breakdown (Protein/Carbohydrates/Fats) in both grams and percentages.
- Meal Entry Correction Interface: Provides an intuitive user interface that allows quick manual adjustments to AI-generated food items, quantities, or categories, ensuring accuracy if the LLM misinterprets input.
- User Profile & BMR Calculation: Enables users to input essential profile data (weight, height, age, gender) for automatic calculation of Basal Metabolic Rate (BMR) using the Mifflin-St Jeor Equation, informing personalized daily calorie targets.
- Secure Data Persistence: Handles the secure storage of user profiles, daily meal logs, and associated nutritional data in a cloud database (e.g., Firebase/Supabase as mentioned).

## Style Guidelines:

- Primary color: A fresh and invigorating green (#52A329) to signify health and vitality.
- Background color: A subtly desaturated, light green (#F2F4F0) providing a clean and serene canvas.
- Accent color: A bright, lively yellow-green (#73FF19) used for highlights and interactive elements to provide clear contrast.
- Headline font: 'Space Grotesk' (sans-serif) for a modern, scientific, and slightly technical feel. Body font: 'Inter' (sans-serif) for high readability and a clean, objective presentation of data.
- Utilize modern, clean, and minimalist outline icons for representing food categories, macros, and interface actions, enhancing data clarity.
- Adopt a mobile-first, responsive design with a clean, card-based layout on dashboards to emphasize critical nutritional information and streamline the logging process.
- Implement subtle and efficient micro-animations for feedback on successful meal logging, data updates on the dashboard, and seamless transitions to minimize perceived latency.