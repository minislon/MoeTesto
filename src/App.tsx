/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Calculator, ChefHat, Scale, Droplets, Wheat, RefreshCcw, Info } from 'lucide-react';
import { motion } from 'motion/react';

// Define the ingredient type
interface Ingredient {
  id: string;
  name: string;
  amount: number;
  unit: string;
  icon: React.ReactNode;
}

export default function App() {
  // Initial state based on the user's provided recipe
  // Total weight: 1000 + 6 + 18 + 75 + 550 = 1649g
  // Assuming standard 275g dough ball -> ~6 pizzas
  const [basePizzas, setBasePizzas] = useState(6);
  const [targetPizzas, setTargetPizzas] = useState(1);
  
  const [ingredients, setIngredients] = useState<Ingredient[]>([
    { id: 'flour', name: 'Просеянная мука', amount: 1000, unit: 'г', icon: <Wheat className="w-4 h-4" /> },
    { id: 'water', name: 'Чистая вода', amount: 550, unit: 'г', icon: <Droplets className="w-4 h-4" /> },
    { id: 'oil', name: 'Масло (оливковое/подсолнечное)', amount: 75, unit: 'г', icon: <Droplets className="w-4 h-4 text-yellow-500" /> },
    { id: 'salt', name: 'Соль морская', amount: 18, unit: 'г', icon: <Scale className="w-4 h-4" /> },
    { id: 'yeast', name: 'Дрожжи живые', amount: 6, unit: 'г', icon: <RefreshCcw className="w-4 h-4" /> },
  ]);

  const handleIngredientChange = (id: string, value: string) => {
    const numValue = parseFloat(value);
    if (isNaN(numValue)) return;
    
    setIngredients(prev => prev.map(ing => 
      ing.id === id ? { ...ing, amount: numValue } : ing
    ));
  };

  // Calculate total weight of the base recipe
  const totalWeight = ingredients.reduce((sum, ing) => sum + ing.amount, 0);
  
  // Calculate weight per pizza based on the "base pizzas" count
  const weightPerPizza = totalWeight / basePizzas;

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 font-sans p-4 md:p-8">
      <div className="max-w-3xl mx-auto">
        
        {/* Header */}
        <motion.header 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 text-center"
        >
          <div className="inline-flex items-center justify-center p-3 bg-orange-500 rounded-2xl mb-4 shadow-lg shadow-orange-500/20">
            <ChefHat className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-stone-800 mb-2 tracking-tight">
            Калькулятор Теста
          </h1>
          <p className="text-stone-500">
            Пересчет ингредиентов для идеальной пиццы
          </p>
        </motion.header>

        <div className="grid md:grid-cols-2 gap-6">
          
          {/* Left Column: Base Recipe */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-2xl p-6 shadow-sm border border-stone-200"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold flex items-center gap-2">
                <Info className="w-5 h-5 text-orange-500" />
                Базовый Рецепт
              </h2>
              <div className="text-xs font-mono bg-stone-100 px-2 py-1 rounded text-stone-500">
                ~{(totalWeight / 1000).toFixed(2)} кг
              </div>
            </div>

            <div className="space-y-4">
              {ingredients.map((ing) => (
                <div key={ing.id} className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-stone-50 flex items-center justify-center text-stone-400">
                    {ing.icon}
                  </div>
                  <div className="flex-1">
                    <label className="text-xs font-medium text-stone-500 uppercase tracking-wider block mb-1">
                      {ing.name}
                    </label>
                    <div className="relative">
                      <input
                        type="number"
                        value={ing.amount}
                        onChange={(e) => handleIngredientChange(ing.id, e.target.value)}
                        className="w-full bg-stone-50 border border-stone-200 rounded-lg px-3 py-2 text-stone-800 font-mono focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all"
                      />
                      <span className="absolute right-3 top-2 text-stone-400 text-sm font-mono">
                        {ing.unit}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-stone-100">
              <label className="text-xs font-medium text-stone-500 uppercase tracking-wider block mb-2">
                Этот рецепт рассчитан на (пицц):
              </label>
              <div className="flex items-center gap-4">
                <input
                  type="range"
                  min="1"
                  max="20"
                  value={basePizzas}
                  onChange={(e) => setBasePizzas(parseInt(e.target.value))}
                  className="flex-1 h-2 bg-stone-200 rounded-lg appearance-none cursor-pointer accent-orange-500"
                />
                <div className="w-16 text-center font-mono text-xl font-bold text-stone-800 bg-stone-100 rounded-lg py-1">
                  {basePizzas}
                </div>
              </div>
              <p className="text-xs text-stone-400 mt-2 text-center">
                Вес одной заготовки: ~{weightPerPizza.toFixed(0)} г
              </p>
            </div>
          </motion.div>

          {/* Right Column: Target Calculation */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-stone-900 text-white rounded-2xl p-6 shadow-xl flex flex-col"
          >
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-lg font-semibold flex items-center gap-2 text-white">
                <Calculator className="w-5 h-5 text-orange-400" />
                Результат
              </h2>
            </div>

            <div className="mb-8">
              <label className="text-xs font-medium text-stone-400 uppercase tracking-wider block mb-3">
                Сколько пицц нужно?
              </label>
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => setTargetPizzas(Math.max(1, targetPizzas - 1))}
                  className="w-12 h-12 rounded-xl bg-stone-800 hover:bg-stone-700 text-white flex items-center justify-center text-xl font-bold transition-colors"
                >
                  -
                </button>
                <div className="flex-1 text-center">
                  <span className="text-5xl font-bold font-mono text-white tracking-tighter">
                    {targetPizzas}
                  </span>
                  <span className="text-stone-500 ml-2 font-medium">шт</span>
                </div>
                <button 
                  onClick={() => setTargetPizzas(targetPizzas + 1)}
                  className="w-12 h-12 rounded-xl bg-stone-800 hover:bg-stone-700 text-white flex items-center justify-center text-xl font-bold transition-colors"
                >
                  +
                </button>
              </div>
            </div>

            <div className="flex-1 bg-stone-800/50 rounded-xl p-4 space-y-3 border border-white/5">
              {ingredients.map((ing) => {
                // Calculation: (Amount / BasePizzas) * TargetPizzas
                const calculatedAmount = (ing.amount / basePizzas) * targetPizzas;
                
                return (
                  <div key={ing.id} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
                    <span className="text-stone-400 text-sm">{ing.name}</span>
                    <span className="font-mono text-lg font-bold text-orange-400">
                      {Number.isInteger(calculatedAmount) 
                        ? calculatedAmount 
                        : calculatedAmount.toFixed(1)}
                      <span className="text-xs text-stone-500 ml-1">{ing.unit}</span>
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 text-center">
              <p className="text-stone-500 text-xs uppercase tracking-widest">
                Общий вес теста
              </p>
              <p className="text-2xl font-mono font-bold text-white">
                {((totalWeight / basePizzas) * targetPizzas).toFixed(0)} г
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

