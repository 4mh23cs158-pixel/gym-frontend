import React from 'react';

const ComparisonCard = ({ today, yesterday, title, unit, colorClass }) => {
    const diff = today - yesterday;
    const isIncrease = diff > 0;
    const isSame = diff === 0;

    return (
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h4 className="text-sm font-medium text-gray-500 mb-4">{title}</h4>

            <div className="flex items-end justify-between">
                <div>
                    <span className="text-3xl font-bold text-gray-900">{today}</span>
                    <span className="text-sm text-gray-400 ml-1">{unit}</span>
                </div>

                <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-bold ${isSame ? 'bg-gray-50 text-gray-400' :
                        isIncrease ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'
                    }`}>
                    <span>{isSame ? '' : isIncrease ? '↑' : '↓'}</span>
                    <span>{Math.abs(diff)} {unit}</span>
                </div>
            </div>

            <div className="mt-4 flex items-center gap-2">
                <div className="flex-1 h-1.5 bg-gray-50 rounded-full overflow-hidden">
                    <div
                        className={`h-full ${colorClass} rounded-full transition-all duration-500`}
                        style={{ width: `${Math.min((today / Math.max(yesterday, 1)) * 50, 100)}%` }}
                    />
                </div>
                <span className="text-[10px] text-gray-300 font-medium">vs Yesterday ({yesterday})</span>
            </div>
        </div>
    );
};

export default ComparisonCard;
