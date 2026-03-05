import React from 'react';

const WorkoutCard = ({ workout, onDelete }) => {
    const date = new Date(workout.created_at);
    const timeString = date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const volume = (workout.sets || 0) * (workout.reps || 0) * (workout.weight || 0);

    return (
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow group relative">
            <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-200 flex items-center justify-center text-xl">
                        💪
                    </div>
                    <div>
                        <h3 className="font-semibold text-gray-900 text-lg leading-tight">{workout.exercise_name}</h3>
                        <p className="text-xs text-gray-400 mt-0.5">{timeString}</p>
                    </div>
                </div>
                <button
                    onClick={() => onDelete(workout.id)}
                    className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                    title="Delete workout"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                </button>
            </div>

            <div className="flex items-center gap-6">
                <div className="flex flex-col">
                    <span className="text-[10px] text-gray-400 font-medium uppercase">Sets</span>
                    <span className="text-lg font-bold text-gray-800">{workout.sets}</span>
                </div>
                <div className="flex flex-col">
                    <span className="text-[10px] text-gray-400 font-medium uppercase">Reps</span>
                    <span className="text-lg font-bold text-gray-800">{workout.reps}</span>
                </div>
                <div className="flex flex-col">
                    <span className="text-[10px] text-gray-400 font-medium uppercase">Weight</span>
                    <span className="text-lg font-bold text-gray-800">{workout.weight}<span className="text-xs ml-0.5 font-normal">kg</span></span>
                </div>
                <div className="ml-auto bg-indigo-50 px-3 py-1.5 rounded-xl flex flex-col items-end">
                    <span className="text-[10px] text-indigo-400 font-medium uppercase">Volume</span>
                    <span className="text-sm font-bold text-indigo-600">{volume} kg</span>
                </div>
            </div>
        </div>
    );
};

export default WorkoutCard;
