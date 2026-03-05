import React from 'react';

const MealCard = ({ meal, onDelete }) => {
    const date = new Date(meal.created_at);
    const timeString = date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    return (
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow group relative">
            <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-orange-50 border border-orange-200 flex items-center justify-center text-xl">
                        🍽️
                    </div>
                    <div>
                        <h3 className="font-semibold text-gray-900 text-lg leading-tight">{meal.name}</h3>
                        <p className="text-xs text-gray-400 mt-0.5">{timeString}</p>
                    </div>
                </div>
                <button
                    onClick={() => onDelete(meal.id)}
                    className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                    title="Delete meal"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
                <NutrientBadge label="Calories" value={meal.calories} unit="kcal" color="bg-red-50 text-red-600" />
                <NutrientBadge label="Protein" value={meal.protein} unit="g" color="bg-blue-50 text-blue-600" />
                <NutrientBadge label="Carbs" value={meal.carbs} unit="g" color="bg-amber-50 text-amber-600" />
                <NutrientBadge label="Fats" value={meal.fat} unit="g" color="bg-emerald-50 text-emerald-600" />
            </div>
        </div>
    );
};

const NutrientBadge = ({ label, value, unit, color }) => (
    <div className={`px-3 py-2 rounded-xl ${color} flex flex-col`}>
        <span className="text-[10px] font-medium uppercase tracking-wider opacity-70">{label}</span>
        <span className="text-sm font-bold">{value}<span className="text-[10px] ml-0.5 font-normal">{unit}</span></span>
    </div>
);

export default MealCard;
