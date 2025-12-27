import React from 'react';
import { Mail, Phone, MapPin, Calendar, ExternalLink } from 'lucide-react';

const UserCard = ({ user, onClick }) => {
  return (
    <div 
      onClick={onClick}
      className="group bg-white rounded-3xl shadow-lg overflow-hidden transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 dark:bg-slate-800 border border-slate-100 dark:border-slate-800 cursor-pointer relative"
    >
      {/* Header Banner */}
      <div className="h-28 bg-linear-to-br from-blue-500 via-blue-600 to-purple-700"></div>
      
      {/* Top Right Hover Indicator */}
      <div className="absolute top-4 right-4 z-10 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-4 group-hover:translate-x-0">
        <div className="bg-white/20 backdrop-blur-md p-2 rounded-xl border border-white/30 text-white shadow-lg">
          <ExternalLink size={18} />
        </div>
      </div>

      <div className="px-6 pb-8 relative">
        {/* Avatar with Ring */}
        <div className="relative -mt-14 mb-6 flex justify-center">
          <div className="relative">
            <img 
              src={user.picture.large} 
              alt={`${user.name.first}`}
              className="w-28 h-28 rounded-[2rem] border-4 border-white dark:border-slate-800 shadow-2xl object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 border-4 border-white dark:border-slate-800 rounded-full"></div>
          </div>
        </div>
        
        <div className="text-center mb-8">
          <h3 className="text-xl font-black text-slate-900 dark:text-white capitalize tracking-tight">
            {user.name.title} {user.name.first} {user.name.last}
          </h3>
          <p className="text-blue-500 dark:text-blue-400 font-bold text-xs uppercase tracking-widest mt-1">
            @{user.login.username}
          </p>
        </div>

        <div className="space-y-4">
          <div className="flex items-center gap-4 p-3 rounded-2xl bg-slate-50 dark:bg-slate-900/50 border border-transparent hover:border-blue-100 dark:hover:border-blue-900/30 transition-colors">
            <div className="w-8 h-8 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0">
              <Mail size={16} />
            </div>
            <span className="text-sm font-medium text-slate-600 dark:text-slate-300 truncate">{user.email}</span>
          </div>

          <div className="flex items-center gap-4 p-3 rounded-2xl bg-slate-50 dark:bg-slate-900/50 border border-transparent hover:border-blue-100 dark:hover:border-blue-900/30 transition-colors">
            <div className="w-8 h-8 rounded-lg bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-600 dark:text-indigo-400 shrink-0">
              <MapPin size={16} />
            </div>
            <span className="text-sm font-medium text-slate-600 dark:text-slate-300 truncate">{user.location.city}, {user.location.country}</span>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800">
             <div className="flex items-center gap-2 text-slate-400">
                <Calendar size={14} />
                <span className="text-[10px] font-bold uppercase tracking-tighter">Joined {new Date(user.registered.date).getFullYear()}</span>
             </div>
             <div className="text-[10px] font-black px-2 py-1 bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400 rounded-md uppercase">
                {user.nat}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserCard;
