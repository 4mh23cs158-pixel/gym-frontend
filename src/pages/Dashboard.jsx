import { useEffect, useState } from 'react';
import { getMeals, getWorkouts, getGoals } from '../services/api';
import ProgressChart from '../components/ProgressChart';
import ComparisonCard from '../components/ComparisonCard';

export default function Dashboard() {
    const [meals, setMeals] = useState([]);
    const [workouts, setWorkouts] = useState([]);
    const [goals, setGoals] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [mealsRes, workoutsRes, goalsRes] = await Promise.all([
                    getMeals(),
                    getWorkouts(),
                    getGoals(),
                ]);
                setMeals(mealsRes.data);
                setWorkouts(workoutsRes.data);
                setGoals(Array.isArray(goalsRes.data) ? goalsRes.data[0] : goalsRes.data);
            } catch (err) {
                console.error('Error fetching dashboard data:', err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    // Helper to group by date
    const groupDataByDate = (data) => {
        const groups = {};
        data.forEach(item => {
            const date = item.created_at.split('T')[0];
            if (!groups[date]) groups[date] = [];
            groups[date].push(item);
        });
        return groups;
    };

    const mealsByDate = groupDataByDate(meals);
    const workoutsByDate = groupDataByDate(workouts);

    const todayStr = new Date().toISOString().split('T')[0];
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toISOString().split('T')[0];

    // Today's metrics
    const todayMeals = mealsByDate[todayStr] || [];
    const todayWorkouts = workoutsByDate[todayStr] || [];
    const metricsToday = {
        calories: todayMeals.reduce((sum, m) => sum + m.calories, 0),
        protein: todayMeals.reduce((sum, m) => sum + m.protein, 0),
        carbs: todayMeals.reduce((sum, m) => sum + m.carbs, 0),
        fats: todayMeals.reduce((sum, m) => sum + m.fat, 0),
        workouts: todayWorkouts.length
    };

    // Yesterday's metrics
    const yesterdayMeals = mealsByDate[yesterdayStr] || [];
    const yesterdayWorkouts = workoutsByDate[yesterdayStr] || [];
    const metricsYesterday = {
        calories: yesterdayMeals.reduce((sum, m) => sum + m.calories, 0),
        protein: yesterdayMeals.reduce((sum, m) => sum + m.protein, 0),
        carbs: yesterdayMeals.reduce((sum, m) => sum + m.carbs, 0),
        fats: yesterdayMeals.reduce((sum, m) => sum + m.fat, 0),
        workouts: yesterdayWorkouts.length
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-[60vh]">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-12 h-12 rounded-full border-4 border-primary-200 border-t-primary-500 animate-spin"></div>
                    <p className="text-gray-500 font-medium">Loading your dashboard...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
            <header className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Welcome Back!</h1>
                    <p className="text-gray-500 mt-1">Here's how your fitness journey is going today.</p>
                </div>
                <div className="flex items-center gap-3 bg-white p-2 rounded-2xl shadow-sm border border-gray-100 self-start">
                    <div className="px-4 py-2 bg-indigo-50 text-indigo-700 rounded-xl font-bold text-sm">
                        Workout Streak: 5 Days 🔥
                    </div>
                </div>
            </header>

            {/* Daily Comparison */}
            <section className="mb-10">
                <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                    <span className="text-2xl">⚡</span> Today vs Yesterday
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                    <ComparisonCard title="Calories" today={metricsToday.calories} yesterday={metricsYesterday.calories} unit="kcal" colorClass="bg-red-500" />
                    <ComparisonCard title="Protein" today={metricsToday.protein} yesterday={metricsYesterday.protein} unit="g" colorClass="bg-purple-500" />
                    <ComparisonCard title="Carbs" today={metricsToday.carbs} yesterday={metricsYesterday.carbs} unit="g" colorClass="bg-amber-500" />
                    <ComparisonCard title="Fats" today={metricsToday.fats} yesterday={metricsYesterday.fats} unit="g" colorClass="bg-emerald-500" />
                    <ComparisonCard title="Workouts" today={metricsToday.workouts} yesterday={metricsYesterday.workouts} unit="cnt" colorClass="bg-indigo-500" />
                </div>
            </section>

            {/* Analytics & Goals */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Charts Area */}
                <div className="lg:col-span-2 space-y-8">
                    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                        <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center justify-between">
                            Weekly Calorie Trend
                            <span className="text-xs font-normal text-gray-400">Last 7 Days</span>
                        </h3>
                        <ProgressChart data={mealsByDate} type="calories" />
                    </div>

                    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                        <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center justify-between">
                            Protein Intake Trend
                            <span className="text-xs font-normal text-gray-400">Daily Average</span>
                        </h3>
                        <ProgressChart data={mealsByDate} type="protein" />
                    </div>
                </div>

                {/* Goals & Streak */}
                <div className="space-y-8">
                    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                        <h3 className="text-lg font-bold text-gray-900 mb-6">🎯 Goal Progress</h3>
                        <div className="space-y-6">
                            <GoalProgressItem
                                label="Daily Calories"
                                current={metricsToday.calories}
                                target={goals?.calorie_goal || 2000}
                                unit="kcal"
                                icon="🔥"
                            />
                            <GoalProgressItem
                                label="Daily Protein"
                                current={metricsToday.protein}
                                target={goals?.protein_goal || 150}
                                unit="g"
                                icon="🥩"
                            />
                            <GoalProgressItem
                                label="Weekly Sessions"
                                current={workouts.length} // User requested weekly goal progress
                                target={goals?.workout_goal || 5}
                                unit="sess"
                                icon="💪"
                            />
                        </div>
                    </div>

                    <div className="bg-gradient-to-br from-indigo-600 to-primary-700 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden">
                        <div className="relative z-10">
                            <h3 className="text-xl font-bold mb-2">Keep it up!</h3>
                            <p className="text-indigo-100 text-sm mb-6">You're only 2 days away from beating your personal record.</p>
                            <button className="bg-white text-indigo-600 px-6 py-3 rounded-xl font-bold text-sm shadow-lg hover:scale-105 transition-transform">
                                Log Todays Workout
                            </button>
                        </div>
                        <div className="absolute -bottom-6 -right-6 text-9xl opacity-10 rotate-12">🏋️</div>
                    </div>
                </div>
            </div>
        </div>
    );
}

function GoalProgressItem({ label, current, target, unit, icon }) {
    const percentage = Math.min(Math.round((current / target) * 100), 100);
    return (
        <div>
            <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                    <span className="text-lg">{icon}</span>
                    <span className="text-sm font-bold text-gray-700">{label}</span>
                </div>
                <span className="text-xs font-bold text-gray-400">{current} / {target} {unit}</span>
            </div>
            <div className="h-2 w-full bg-gray-50 rounded-full overflow-hidden">
                <div
                    className="h-full bg-indigo-500 rounded-full transition-all duration-1000"
                    style={{ width: `${percentage}%` }}
                />
            </div>
        </div>
    );
}
