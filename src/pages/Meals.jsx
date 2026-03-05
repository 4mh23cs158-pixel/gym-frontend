import { useEffect, useState, useCallback } from 'react';
import { getMeals, addMeal, deleteMeal, searchMeals } from '../services/api';
import MealCard from '../components/MealCard';

export default function Meals() {
    const [meals, setMeals] = useState([]);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');
    const [showForm, setShowForm] = useState(false);

    // Search & Quantity State
    const [query, setQuery] = useState('');
    const [searchResults, setSearchResults] = useState([]);
    const [selectedFood, setSelectedFood] = useState(null);
    const [quantity, setQuantity] = useState(100);
    const [unit, setUnit] = useState('grams');
    const [searching, setSearching] = useState(false);

    useEffect(() => {
        fetchMeals();
    }, []);

    // Debounced Search
    useEffect(() => {
        const delayDebounceFn = setTimeout(async () => {
            if (query.length > 2 && !selectedFood) {
                setSearching(true);
                try {
                    const res = await searchMeals(query);
                    setSearchResults(res.data);
                } catch (err) {
                    console.error("Search failed", err);
                } finally {
                    setSearching(false);
                }
            } else {
                setSearchResults([]);
            }
        }, 500);

        return () => clearTimeout(delayDebounceFn);
    }, [query, selectedFood]);

    const fetchMeals = async () => {
        try {
            const res = await getMeals();
            setMeals(res.data);
        } catch (err) {
            console.error('Error fetching meals:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        setError('');
        try {
            await addMeal({
                meal_name: selectedFood ? selectedFood.name : query,
                quantity: Number(quantity),
                unit: unit
            });
            setQuery('');
            setSelectedFood(null);
            setQuantity(100);
            setUnit('grams');
            setShowForm(false);
            fetchMeals();
        } catch (err) {
            setError(err.response?.data?.detail || 'Failed to add meal');
        } finally {
            setSubmitting(false);
        }
    };

    const handleDelete = async (id) => {
        if (!confirm('Delete this meal?')) return;
        try {
            await deleteMeal(id);
            setMeals(meals.filter((m) => m.id !== id));
        } catch (err) {
            console.error('Error deleting meal:', err);
        }
    };

    const handleSelectFood = (food) => {
        setSelectedFood(food);
        setQuery(food.name);
        setSearchResults([]);
    };

    // Grouping logic
    const groupMealsByDate = () => {
        const groups = {};
        meals.forEach(meal => {
            const dateObj = new Date(meal.created_at);
            const dateStr = dateObj.toLocaleDateString([], { weekday: 'long', month: 'short', day: 'numeric' });
            if (!groups[dateStr]) groups[dateStr] = [];
            groups[dateStr].push(meal);
        });
        return groups;
    };

    const groupedMeals = groupMealsByDate();
    const sortedDates = Object.keys(groupedMeals).sort((a, b) => new Date(groupedMeals[b][0].created_at) - new Date(groupedMeals[a][0].created_at));

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-[60vh]">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-12 h-12 rounded-full border-4 border-primary-200 border-t-primary-500 animate-spin"></div>
                    <p className="text-gray-500 font-medium">Loading meals...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Meals</h1>
                    <p className="text-gray-500 mt-1">Track your nutrition with precision</p>
                </div>
                <button
                    onClick={() => setShowForm(!showForm)}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl font-semibold flex items-center gap-2 self-start transition-colors shadow-lg shadow-indigo-100"
                >
                    {showForm ? 'Cancel' : 'Add Meal'}
                </button>
            </div>

            {/* Enhanced Add Form */}
            {showForm && (
                <div className="bg-white rounded-2xl p-6 mb-8 shadow-sm border border-gray-100 animate-slide-up relative">
                    <h2 className="text-lg font-bold text-gray-900 mb-6">Log Workout Food</h2>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="relative">
                            <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Search Food</label>
                            <input
                                type="text"
                                value={query}
                                onChange={(e) => {
                                    setQuery(e.target.value);
                                    if (selectedFood) setSelectedFood(null);
                                }}
                                className="w-full px-4 py-4 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-indigo-500 font-medium text-gray-900"
                                placeholder="Search for a dish or product..."
                                required
                            />
                            {searching && (
                                <div className="absolute right-4 top-[50%] -translate-y-[20%]">
                                    <div className="w-4 h-4 rounded-full border-2 border-indigo-200 border-t-indigo-600 animate-spin"></div>
                                </div>
                            )}

                            {/* Dropdown Results */}
                            {searchResults.length > 0 && (
                                <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-2xl border border-gray-100 z-50 overflow-hidden">
                                    {searchResults.map((food) => (
                                        <button
                                            key={food.id}
                                            type="button"
                                            onClick={() => handleSelectFood(food)}
                                            className="w-full text-left px-5 py-4 hover:bg-gray-50 transition-colors flex items-center gap-4 border-b border-gray-50 last:border-none"
                                        >
                                            {food.image ? (
                                                <img src={food.image} alt={food.name} className="w-10 h-10 rounded-lg object-cover bg-gray-100" />
                                            ) : (
                                                <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center text-xl">🍲</div>
                                            )}
                                            <div>
                                                <p className="font-bold text-gray-900 text-sm">{food.name}</p>
                                                <p className="text-xs text-gray-400">{food.brand || 'General Product'} {food.serving_size && `• ${food.serving_size}`}</p>
                                            </div>
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Quantity</label>
                                <input
                                    type="number"
                                    value={quantity}
                                    onChange={(e) => setQuantity(e.target.value)}
                                    className="w-full px-4 py-4 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-indigo-500 font-bold text-gray-900"
                                    min="0.1"
                                    step="0.1"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Measurement</label>
                                <select
                                    value={unit}
                                    onChange={(e) => setUnit(e.target.value)}
                                    className="w-full px-4 py-4 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-indigo-500 font-bold text-gray-900 appearance-none bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20fill%3D%22none%22%20viewBox%3D%220%200%2024%2024%20stroke%3D%22color%22%3E%3Cpath%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20stroke-width%3D%222%22%20d%3D%22M19%209l-7%207-7-7%22%20%2F%3E%3C%2Fsvg%3E')]"
                                >
                                    <option value="grams">Grams (g)</option>
                                    <option value="cups">Cups</option>
                                    <option value="servings">Servings / Portions</option>
                                </select>
                            </div>
                        </div>

                        <div className="flex justify-end pt-4">
                            <button
                                type="submit"
                                disabled={submitting}
                                className="bg-gray-900 text-white px-10 py-4 rounded-2xl font-black hover:bg-black transition-all shadow-xl shadow-gray-100 disabled:opacity-50"
                            >
                                {submitting ? 'CALCULATING...' : 'LOG MEAL'}
                            </button>
                        </div>
                    </form>
                    {error && <p className="mt-4 text-sm text-red-500 font-medium bg-red-50 p-4 rounded-2xl">{error}</p>}
                </div>
            )}

            {/* Meals List */}
            {meals.length === 0 ? (
                <div className="text-center py-16 bg-white rounded-3xl border border-dashed border-gray-200">
                    <span className="text-6xl mb-4 block">🍲</span>
                    <h3 className="text-xl font-semibold text-gray-700 mb-2">Your plate is empty</h3>
                    <p className="text-gray-400">Search for food and adjust measurements above!</p>
                </div>
            ) : (
                <div className="space-y-12">
                    {sortedDates.map(dateStr => (
                        <div key={dateStr}>
                            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-6 flex items-center gap-4">
                                <span>{dateStr}</span>
                                <div className="h-px bg-gray-100 flex-1"></div>
                            </h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                {groupedMeals[dateStr].map(meal => (
                                    <MealCard key={meal.id} meal={meal} onDelete={handleDelete} />
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
