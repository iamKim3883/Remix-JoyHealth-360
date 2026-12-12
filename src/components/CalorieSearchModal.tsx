import React, { useState } from 'react';
import { GLOBAL_FOOD_DATABASE, FoodItem } from '../data/calorieDatabase';
import { Search, Flame, X, Scale, Info, Plus, CheckCircle2, Utensils, Apple, Coffee, Sparkles } from 'lucide-react';

interface CalorieSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectFoodItem?: (foodName: string, calories: number, ingredients: string) => void;
}

export const CalorieSearchModal: React.FC<CalorieSearchModalProps> = ({
  isOpen,
  onClose,
  onSelectFoodItem
}) => {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedFood, setSelectedFood] = useState<FoodItem>(GLOBAL_FOOD_DATABASE[0]);
  const [servingGrams, setServingGrams] = useState<number>(GLOBAL_FOOD_DATABASE[0].standardServingGrams);

  if (!isOpen) return null;

  const filteredFoods = GLOBAL_FOOD_DATABASE.filter((food) => {
    const matchesCategory = selectedCategory === 'all' || food.category === selectedCategory;
    const matchesSearch =
      food.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      food.nameEn.toLowerCase().includes(searchTerm.toLowerCase()) ||
      food.categoryName.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleSelectFood = (food: FoodItem) => {
    setSelectedFood(food);
    setServingGrams(food.standardServingGrams);
  };

  // Live calculated metrics
  const ratio = servingGrams / 100;
  const calculatedCal = Math.round(selectedFood.caloriesPer100g * ratio);
  const calculatedProtein = Math.round(selectedFood.proteinGrams * (servingGrams / selectedFood.standardServingGrams) * 10) / 10;
  const calculatedCarbs = Math.round(selectedFood.carbsGrams * (servingGrams / selectedFood.standardServingGrams) * 10) / 10;
  const calculatedFat = Math.round(selectedFood.fatGrams * (servingGrams / selectedFood.standardServingGrams) * 10) / 10;
  const calculatedFiber = Math.round(selectedFood.fiberGrams * (servingGrams / selectedFood.standardServingGrams) * 10) / 10;

  const handleApplyToMeal = () => {
    if (onSelectFoodItem) {
      onSelectFoodItem(
        `${selectedFood.name} (${servingGrams}g)`,
        calculatedCal,
        `Khấu phần ${servingGrams}g, chứa ${calculatedProtein}g Đạm, ${calculatedCarbs}g Tinh Bột`
      );
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-750 w-full max-w-4xl rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="p-5 sm:p-6 bg-slate-850 border-b border-slate-750 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-amber-500 to-orange-500 flex items-center justify-center text-slate-950 font-black shadow-lg">
              <Flame className="w-5 h-5 fill-current" />
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-black text-white">
                Công Cụ Tra Cứu &amp; Tính Calo Món Ăn Toàn Cầu
              </h3>
              <p className="text-xs text-slate-400">
                Tra cứu hàm lượng Calo, Đạm, Tinh bột, Chất béo cho mọi món ăn Việt Nam &amp; Thế Giới
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search & Category Filter */}
        <div className="p-4 bg-slate-900 border-b border-slate-800 space-y-3">
          <div className="flex items-center gap-2 bg-slate-950 px-4 py-2.5 rounded-2xl border border-slate-800 focus-within:border-amber-500 transition-all">
            <Search className="w-4 h-4 text-amber-400 shrink-0" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Nhập tên món ăn (Phở, Cơm Tấm, Pizza, Trà Sữa, Gà Rán, Sushi...)"
              className="w-full bg-transparent text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none"
            />
            {searchTerm && (
              <button onClick={() => setSearchTerm('')} className="text-slate-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none pb-1">
            {[
              { id: 'all', label: 'Tất Cả Món' },
              { id: 'vietnamese', label: '🇻🇳 Món Việt Nam' },
              { id: 'fastfood', label: '🍕 Fast Food & Âu' },
              { id: 'beverage', label: '🧋 Đồ Uống & Trà Sữa' },
              { id: 'fruit_veg', label: '🥑 Trái Cây & Nông Sản' },
              { id: 'global', label: '🍣 Món Châu Á' }
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold shrink-0 transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-amber-500 text-slate-950 shadow-md'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-750'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Content Body: Left List, Right Calculator Detail */}
        <div className="grid grid-cols-1 md:grid-cols-12 flex-1 overflow-hidden">
          
          {/* Left: Food Items List (5 Cols) */}
          <div className="md:col-span-5 border-r border-slate-800 p-3 overflow-y-auto space-y-2 max-h-[360px] md:max-h-none">
            {filteredFoods.length > 0 ? (
              filteredFoods.map((food) => {
                const isSelected = selectedFood.id === food.id;
                return (
                  <button
                    key={food.id}
                    onClick={() => handleSelectFood(food)}
                    className={`w-full text-left p-3 rounded-2xl border transition-all flex items-center justify-between ${
                      isSelected
                        ? 'bg-amber-500/10 border-amber-500 text-white shadow-lg'
                        : 'bg-slate-850/60 border-slate-800 text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    <div>
                      <div className="text-xs font-bold text-white flex items-center gap-1.5">
                        <Utensils className="w-3.5 h-3.5 text-amber-400" />
                        <span>{food.name}</span>
                      </div>
                      <div className="text-[10px] text-slate-400 mt-0.5">{food.standardServingName}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs font-black text-amber-400">{food.standardCalories} kcal</div>
                      <div className="text-[10px] text-slate-500">{food.categoryName}</div>
                    </div>
                  </button>
                );
              })
            ) : (
              <div className="p-8 text-center text-xs text-slate-500">
                Không tìm thấy món ăn phù hợp với từ khóa
              </div>
            )}
          </div>

          {/* Right: Interactive Serving Adjuster & Macronutrients (7 Cols) */}
          <div className="md:col-span-7 p-5 space-y-5 overflow-y-auto bg-slate-950/40">
            
            {/* Selected Title & Standard Badge */}
            <div className="space-y-2 pb-4 border-b border-slate-800">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                  {selectedFood.categoryName}
                </span>
                <span className="text-xs text-slate-400 italic">{selectedFood.nameEn}</span>
              </div>
              <h4 className="text-xl font-black text-white">{selectedFood.name}</h4>
              <p className="text-xs text-slate-300">{selectedFood.healthTip}</p>
            </div>

            {/* Serving Size Slider & Weight Adjuster */}
            <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                  <Scale className="w-4 h-4 text-amber-400" />
                  <span>Khẩu phần ăn (Gam):</span>
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    min="20"
                    max="1000"
                    step="10"
                    value={servingGrams}
                    onChange={(e) => setServingGrams(Math.max(10, Number(e.target.value)))}
                    className="w-20 bg-slate-950 px-2.5 py-1 rounded-xl border border-slate-700 text-xs text-center font-bold text-amber-400 focus:outline-none"
                  />
                  <span className="text-xs text-slate-400 font-bold">gam</span>
                </div>
              </div>

              <input
                type="range"
                min="50"
                max="800"
                step="10"
                value={servingGrams}
                onChange={(e) => setServingGrams(Number(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none accent-amber-500 cursor-pointer"
              />

              <div className="flex items-center justify-between text-[10px] text-slate-500">
                <span>50g (Nhẹ)</span>
                <span>{selectedFood.standardServingGrams}g (Chuẩn)</span>
                <span>800g (Nhiều)</span>
              </div>
            </div>

            {/* Live Calorie & Macronutrient Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <div className="p-3 rounded-2xl bg-gradient-to-br from-amber-500/20 to-orange-500/10 border border-amber-500/30 text-center">
                <span className="text-[10px] font-bold text-amber-400 uppercase block">Tổng Calo</span>
                <span className="text-xl font-black text-amber-300">{calculatedCal}</span>
                <span className="text-[10px] text-slate-400 block">kcal</span>
              </div>

              <div className="p-3 rounded-2xl bg-slate-900 border border-slate-800 text-center">
                <span className="text-[10px] font-bold text-rose-400 uppercase block">Đạm (Protein)</span>
                <span className="text-lg font-black text-white">{calculatedProtein}g</span>
                <span className="text-[10px] text-slate-500 block">cơ bắp</span>
              </div>

              <div className="p-3 rounded-2xl bg-slate-900 border border-slate-800 text-center">
                <span className="text-[10px] font-bold text-cyan-400 uppercase block">Tinh Bột (Carbs)</span>
                <span className="text-lg font-black text-white">{calculatedCarbs}g</span>
                <span className="text-[10px] text-slate-500 block">năng lượng</span>
              </div>

              <div className="p-3 rounded-2xl bg-slate-900 border border-slate-800 text-center">
                <span className="text-[10px] font-bold text-emerald-400 uppercase block">Chất Béo (Fat)</span>
                <span className="text-lg font-black text-white">{calculatedFat}g</span>
                <span className="text-[10px] text-slate-500 block">chuyển hóa</span>
              </div>
            </div>

            {/* Household Alternatives List */}
            {selectedFood.householdAlternatives && selectedFood.householdAlternatives.length > 0 && (
              <div className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-1.5">
                <span className="text-xs font-bold text-amber-400 flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" /> Món thay thế quen thuộc tương đương:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {selectedFood.householdAlternatives.map((alt, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-xl text-xs bg-slate-800 text-slate-300 border border-slate-700"
                    >
                      {alt}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Apply Button */}
            {onSelectFoodItem && (
              <button
                onClick={handleApplyToMeal}
                className="w-full py-3 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-slate-950 font-black text-xs sm:text-sm shadow-xl flex items-center justify-center gap-2 transition-all"
              >
                <Plus className="w-4 h-4 stroke-[3]" />
                <span>Thêm Món {selectedFood.name} ({calculatedCal} kcal) Vào Thực Đơn</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
