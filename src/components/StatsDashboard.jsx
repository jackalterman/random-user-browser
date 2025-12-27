import React from 'react';
import { Users, Globe2, Venus, Mars, Activity } from 'lucide-react';

const StatsDashboard = ({ users }) => {
  if (!users.length) return null;

  const total = users.length;
  const maleCount = users.filter(u => u.gender === 'male').length;
  const femaleCount = users.filter(u => u.gender === 'female').length;
  
  const nationalities = users.reduce((acc, user) => {
    acc[user.nat] = (acc[user.nat] || 0) + 1;
    return acc;
  }, {});

  const topNats = Object.entries(nationalities)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5);

  return (
    <div className="bg-slate-900 text-white p-8 rounded-[2.5rem] mb-12 border border-slate-800 shadow-2xl overflow-hidden relative group">
      <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
        <Activity size={120} />
      </div>
      
      <div className="flex items-center gap-3 mb-8">
        <div className="p-2 bg-blue-600 rounded-lg">
          <Users size={20} />
        </div>
        <h2 className="text-xl font-black tracking-tight">LIVE DEMOGRAPHICS ANALYTICS</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Gender Split */}
        <div>
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6 flex items-center gap-2">
            Gender Distribution
          </h3>
          <div className="space-y-6">
            <div>
              <div className="flex justify-between mb-2 text-sm font-bold">
                <span className="flex items-center gap-2"><Mars size={16} className="text-blue-400" /> Male</span>
                <span>{Math.round((maleCount / total) * 100)}%</span>
              </div>
              <div className="h-3 bg-slate-800 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-blue-500 transition-all duration-1000" 
                  style={{ width: `${(maleCount / total) * 100}%` }}
                />
              </div>
            </div>
            <div>
              <div className="flex justify-between mb-2 text-sm font-bold">
                <span className="flex items-center gap-2"><Venus size={16} className="text-pink-400" /> Female</span>
                <span>{Math.round((femaleCount / total) * 100)}%</span>
              </div>
              <div className="h-3 bg-slate-800 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-pink-500 transition-all duration-1000" 
                  style={{ width: `${(femaleCount / total) * 100}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Top Nationalities */}
        <div>
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6 flex items-center gap-2">
            Top Nationalities
          </h3>
          <div className="flex flex-wrap gap-4">
            {topNats.map(([nat, count]) => (
              <div key={nat} className="bg-slate-800 px-4 py-3 rounded-2xl border border-slate-700 flex flex-col items-center min-w-[80px]">
                <span className="text-lg font-black text-blue-400">{nat}</span>
                <span className="text-[10px] font-bold text-slate-500 uppercase">{count} Users</span>
                <div className="w-full bg-slate-700 h-1 mt-2 rounded-full">
                  <div 
                    className="bg-blue-500 h-full rounded-full"
                    style={{ width: `${(count / total) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatsDashboard;
