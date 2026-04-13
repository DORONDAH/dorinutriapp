import React from 'react';
import { calculateMacros } from '../utils/nutrition logic';

interface DashboardProps {
  consumed: { calories: number; protein: number; carbs: number; fat: number };
  targets: { calories: number; protein: number; carbs: number; fat: number };
}

const Dashboard: React.FC<DashboardProps> = ({ consumed, targets }) => {
  const progress = (val: number, target: number) => Math.min((val / target) * 100, 100);

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-8">
      <header className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-emerald-600">DoriNutri</h1>
        <div className="text-right text-gray-500 text-sm">Today's Progress</div>
      </header>

      {/* Main Calories Card */}
      <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 flex flex-col items-center">
        <div className="relative w-48 h-48 flex items-center justify-center">
          <svg className="w-full h-full -rotate-90">
            <circle
              cx="96" cy="96" r="88"
              fill="none" stroke="#f3f4f6" strokeWidth="12"
            />
            <circle
              cx="96" cy="96" r="88"
              fill="none" stroke="#10b981" strokeWidth="12"
              strokeDasharray={2 * Math.PI * 88}
              strokeDashoffset={2 * Math.PI * 88 * (1 - progress(consumed.calories, targets.calories) / 100)}
              strokeLinecap="round"
              className="transition-all duration-1000 ease-out"
            />
          </svg>
          <div className="absolute flex flex-col items-center">
            <span className="text-4xl font-black">{targets.calories - consumed.calories}</span>
            <span className="text-xs uppercase tracking-widest text-gray-400">kcal left</span>
          </div>
        </div>
      </div>

      {/* Macro Grid */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Protein', color: 'bg-blue-500', current: consumed.protein, target: targets.protein, unit: 'g' },
          { label: 'Carbs', color: 'bg-amber-500', current: consumed.carbs, target: targets.carbs, unit: 'g' },
          { label: 'Fat', color: 'bg-rose-500', current: consumed.fat, target: targets.fat, unit: 'g' },
        ].map((macro) => (
          <div key={macro.label} className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
            <div className="text-xs text-gray-400 mb-1 font-bold uppercase">{macro.label}</div>
            <div className="text-lg font-bold">{macro.current} <span className="text-xs text-gray-300">/ {macro.target}{macro.unit}</span></div>
            <div className="mt-2 h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
              <div
                className={`h-full ${macro.color} transition-all duration-1000`}
                style={{ width: `${progress(macro.current, macro.target)}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
