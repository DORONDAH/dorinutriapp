import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

interface HistoryData {
  date: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

interface TrendsProps {
  data: HistoryData[];
  targetCalories: number;
}

const Trends: React.FC<TrendsProps> = ({ data, targetCalories }) => {
  return (
    <div className="p-6 space-y-8 bg-white rounded-3xl border border-gray-100 shadow-sm mx-4">
      <div className="space-y-1">
        <h2 className="text-xl font-bold text-gray-800">7-Day Trends</h2>
        <p className="text-sm text-gray-400">Your calorie consistency over the last week</p>
      </div>

      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
            <XAxis
              dataKey="date"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 10, fill: '#9ca3af' }}
              tickFormatter={(str) => str.split('-').slice(1).join('/')}
            />
            <YAxis hide />
            <Tooltip
              contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}
              cursor={{ fill: '#f9fafb' }}
            />
            <Bar
              dataKey="calories"
              fill="#10b981"
              radius={[10, 10, 10, 10]}
              barSize={20}
            />
            {/* Target Line reference would go here if using a ComposedChart */}
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="p-4 bg-emerald-50 rounded-2xl">
          <div className="text-[10px] text-emerald-600 font-bold uppercase mb-1">Avg Calories</div>
          <div className="text-xl font-black text-emerald-900">
            {data.length ? Math.round(data.reduce((acc, curr) => acc + curr.calories, 0) / data.length) : 0}
          </div>
        </div>
        <div className="p-4 bg-blue-50 rounded-2xl">
          <div className="text-[10px] text-blue-600 font-bold uppercase mb-1">Best Streak</div>
          <div className="text-xl font-black text-blue-900">5 Days</div>
        </div>
      </div>
    </div>
  );
};

export default Trends;
