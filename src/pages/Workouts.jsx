import { useEffect, useState } from 'react';
import { getWorkouts, addWorkout, deleteWorkout } from '../services/api';
import WorkoutCard from '../components/WorkoutCard';

export default function Workouts() {
    const [workouts, setWorkouts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');
    const [showForm, setShowForm] = useState(false);
    const [form, setForm] = useState({
        exercise_name: '',
        sets: '',
        reps: '',
        weight: '',
    });

    useEffect(() => {
        fetchWorkouts();
    }, []);

    const fetchWorkouts = async () => {
        try {
            const res = await getWorkouts();
            setWorkouts(res.data);
        } catch (err) {
            console.error('Error fetching workouts:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        setError('');
        try {
            await addWorkout({
                exercise_name: form.exercise_name,
                sets: Number(form.sets),
                reps: Number(form.reps),
                weight: Number(form.weight),
            });
            setForm({ exercise_name: '', sets: '', reps: '', weight: '' });
            setShowForm(false);
            fetchWorkouts();
        } catch (err) {
            setError(err.response?.data?.detail || 'Failed to add workout');
        } finally {
            setSubmitting(false);
        }
    };

    const handleDelete = async (id) => {
        if (!confirm('Delete this workout session?')) return;
        try {
            await deleteWorkout(id);
            setWorkouts(workouts.filter((w) => w.id !== id));
        } catch (err) {
            console.error('Error deleting workout:', err);
        }
    };

    // Grouping logic
    const groupWorkoutsByDate = () => {
        const groups = {};
        workouts.forEach(workout => {
            const dateObj = new Date(workout.created_at);
            const dateStr = dateObj.toLocaleDateString([], { weekday: 'long', month: 'short', day: 'numeric' });
            if (!groups[dateStr]) groups[dateStr] = [];
            groups[dateStr].push(workout);
        });
        return groups;
    };

    const groupedWorkouts = groupWorkoutsByDate();
    const sortedDates = Object.keys(groupedWorkouts).sort((a, b) => new Date(groupedWorkouts[b][0].created_at) - new Date(groupedWorkouts[a][0].created_at));

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-[60vh]">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-12 h-12 rounded-full border-4 border-primary-200 border-t-primary-500 animate-spin"></div>
                    <p className="text-gray-500 font-medium">Loading workouts...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Workouts</h1>
                    <p className="text-gray-500 mt-1">Track your progress and stay consistent</p>
                </div>
                <button
                    onClick={() => setShowForm(!showForm)}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl font-semibold flex items-center gap-2 self-start transition-colors shadow-lg shadow-indigo-100"
                >
                    {showForm ? 'Cancel' : 'Add Workout'}
                </button>
            </div>

            {/* Add Form */}
            {showForm && (
                <div className="bg-white rounded-2xl p-6 mb-8 shadow-sm border border-gray-100 animate-slide-up">
                    <h2 className="text-lg font-bold text-gray-900 mb-6">Log Workout Session</h2>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="md:col-span-2">
                                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Exercise Name</label>
                                <input
                                    type="text"
                                    value={form.exercise_name}
                                    onChange={(e) => setForm({ ...form, exercise_name: e.target.value })}
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-gray-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-medium"
                                    placeholder="e.g., Deadlift"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Sets</label>
                                <input
                                    type="number"
                                    value={form.sets}
                                    onChange={(e) => setForm({ ...form, sets: e.target.value })}
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-gray-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-medium"
                                    placeholder="4"
                                    required
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Reps</label>
                                    <input
                                        type="number"
                                        value={form.reps}
                                        onChange={(e) => setForm({ ...form, reps: e.target.value })}
                                        className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-gray-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-medium"
                                        placeholder="10"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Weight (kg)</label>
                                    <input
                                        type="number"
                                        value={form.weight}
                                        onChange={(e) => setForm({ ...form, weight: e.target.value })}
                                        className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-gray-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-medium"
                                        placeholder="80"
                                        required
                                    />
                                </div>
                            </div>
                        </div>
                        <div className="flex justify-end">
                            <button
                                type="submit"
                                disabled={submitting}
                                className="bg-gray-900 text-white px-10 py-3 rounded-xl font-bold disabled:opacity-50 hover:bg-black transition-colors"
                            >
                                {submitting ? 'Saving...' : 'Log Workout'}
                            </button>
                        </div>
                    </form>
                    {error && <p className="mt-4 text-sm text-red-500 font-medium">{error}</p>}
                </div>
            )}

            {/* Workouts List grouped by Date */}
            {workouts.length === 0 ? (
                <div className="text-center py-16 bg-white rounded-3xl border border-dashed border-gray-200">
                    <span className="text-6xl mb-4 block">🏋️</span>
                    <h3 className="text-xl font-semibold text-gray-700 mb-2">No heavy lifting yet</h3>
                    <p className="text-gray-400">Track your first exercise above!</p>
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
                                {groupedWorkouts[dateStr].map(workout => (
                                    <WorkoutCard key={workout.id} workout={workout} onDelete={handleDelete} />
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
