import { useEffect, useState } from 'react';
import { getGoals, setGoals, getMeals, getWorkouts } from '../services/api';

export default function Goals() {
    const [goals, setGoalsState] = useState(null);
    const [todayMeals, setTodayMeals] = useState([]);
    const [workouts, setWorkouts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [form, setForm] = useState({
        calorie_goal: '',
        protein_goal: '',
        workout_goal: '',
    });

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [goalsRes, mealsRes, workoutsRes] = await Promise.all([
                getGoals(),
                getMeals(),
                getWorkouts()
            ]);

            const data = Array.isArray(goalsRes.data) ? goalsRes.data[0] : goalsRes.data;
            if (data) {
                setGoalsState(data);
                setForm({
                    calorie_goal: data.calorie_goal || '',
                    protein_goal: data.protein_goal || '',
                    workout_goal: data.workout_goal || '',
                });
            }

            const today = new Date().toISOString().split('T')[0];
            setTodayMeals(mealsRes.data.filter(m => m.created_at.startsWith(today)));
            setWorkouts(workoutsRes.data);
        } catch (err) {
            console.error('Error fetching goals data:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        setError('');
        setSuccess('');
        try {
            await setGoals({
                calorie_goal: Number(form.calorie_goal),
                protein_goal: Number(form.protein_goal),
                workout_goal: Number(form.workout_goal),
            });
            setSuccess('Goals updated successfully!');
            fetchData();
            setTimeout(() => setSuccess(''), 3000);
        } catch (err) {
            setError(err.response?.data?.detail || 'Failed to update goals');
        } finally {
            setSubmitting(false);
        }
    };

    const todayCalories = todayMeals.reduce((sum, m) => sum + m.calories, 0);
    const todayProtein = todayMeals.reduce((sum, m) => sum + m.protein, 0);
    const weeklyWorkouts = workouts.length; // Simplified for this view

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-[60vh]">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-12 h-12 rounded-full border-4 border-primary-200 border-t-primary-500 animate-spin"></div>
                    <p className="text-gray-500 font-medium">Loading goals...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
            <header className="mb-10 text-center">
                <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">Set Your Targets</h1>
                <p className="text-gray-500 mt-2 text-lg">Define what success looks like for you.</p>
            </header>

            {/* Progress Bars Section */}
            <div className="bg-white rounded-3xl p-8 shadow-xl shadow-indigo-50 border border-gray-100 mb-10 overflow-hidden relative">
                <div className="absolute top-0 right-0 p-8 text-8xl opacity-5 select-none font-black pointer-events-none">RESULT</div>
                <h2 className="text-xl font-bold text-gray-900 mb-8 flex items-center gap-2">
                    <span className="text-2xl">📈</span> Real-time Progress
                </h2>

                <div className="space-y-10 relative z-10">
                    <GoalProgress
                        label="Daily Calories"
                        current={todayCalories}
                        target={goals?.calorie_goal || 2500}
                        unit="kcal"
                        color="from-orange-400 to-rose-500"
                    />
                    <GoalProgress
                        label="Daily Protein"
                        current={todayProtein}
                        target={goals?.protein_goal || 150}
                        unit="g"
                        color="from-purple-500 to-indigo-600"
                    />
                    <GoalProgress
                        label="Weekly Workouts"
                        current={weeklyWorkouts}
                        target={goals?.workout_goal || 5}
                        unit="sessions"
                        color="from-emerald-400 to-teal-600"
                    />
                </div>
            </div>

            {/* Settings Form */}
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
                <h2 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
                    <span className="text-2xl">⚙️</span> Adjust Goals
                </h2>

                {error && <div className="mb-4 text-red-500 text-sm font-medium bg-red-50 p-4 rounded-2xl">{error}</div>}
                {success && <div className="mb-4 text-emerald-600 text-sm font-medium bg-emerald-50 p-4 rounded-2xl">{success}</div>}

                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                        <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Calories</label>
                        <div className="relative">
                            <input
                                type="number"
                                value={form.calorie_goal}
                                onChange={(e) => setForm({ ...form, calorie_goal: e.target.value })}
                                className="w-full px-4 py-4 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-indigo-500 font-bold text-gray-900"
                                placeholder="2500"
                                required
                            />
                            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 font-medium">kcal</span>
                        </div>
                    </div>
                    <div>
                        <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Protein</label>
                        <div className="relative">
                            <input
                                type="number"
                                value={form.protein_goal}
                                onChange={(e) => setForm({ ...form, protein_goal: e.target.value })}
                                className="w-full px-4 py-4 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-indigo-500 font-bold text-gray-900"
                                placeholder="150"
                                required
                            />
                            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 font-medium">g</span>
                        </div>
                    </div>
                    <div>
                        <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Workouts/Week</label>
                        <div className="relative">
                            <input
                                type="number"
                                value={form.workout_goal}
                                onChange={(e) => setForm({ ...form, workout_goal: e.target.value })}
                                className="w-full px-4 py-4 rounded-2xl bg-gray-50 border-none focus:ring-2 focus:ring-indigo-500 font-bold text-gray-900"
                                placeholder="5"
                                required
                            />
                            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 font-medium">sess</span>
                        </div>
                    </div>
                    <div className="md:col-span-3 flex justify-end pt-4">
                        <button
                            type="submit"
                            disabled={submitting}
                            className="bg-indigo-600 hover:bg-indigo-700 text-white px-12 py-4 rounded-2xl font-black transition-all shadow-xl shadow-indigo-100 disabled:opacity-50"
                        >
                            {submitting ? 'UPDATING...' : 'SAVE TARGETS'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

function GoalProgress({ label, current, target, unit, color }) {
    const percentage = Math.min(Math.round((current / target) * 100), 100);

    return (
        <div>
            <div className="flex items-end justify-between mb-3">
                <div className="flex flex-col">
                    <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">{label}</span>
                    <span className="text-2xl font-black text-gray-900">{current}<span className="text-sm font-medium text-gray-400 ml-1">/ {target} {unit}</span></span>
                </div>
                <span className="text-lg font-black text-indigo-600">{percentage}%</span>
            </div>
            <div className="h-4 w-full bg-gray-50 rounded-full overflow-hidden p-1 border border-gray-100">
                <div
                    className={`h-full rounded-full bg-gradient-to-r ${color} transition-all duration-1000 ease-out shadow-sm`}
                    style={{ width: `${percentage}%` }}
                />
            </div>
        </div>
    );
}
