import React, { useState, useEffect, useCallback } from 'react';
import UserCard from './UserCard';
import UserModal from './UserModal';
import StatsDashboard from './StatsDashboard';
import { Search, Loader2, RefreshCw, BarChart3 } from 'lucide-react';

const UserList = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [page, setPage] = useState(1);
  const [selectedUser, setSelectedUser] = useState(null);
  const [showStats, setShowStats] = useState(false);

  const fetchUsers = useCallback(async (pageNum = 1, append = false) => {
    try {
      setLoading(true);
      const response = await fetch(`https://randomuser.me/api/?page=${pageNum}&results=12`);
      if (!response.ok) throw new Error('Failed to fetch users');
      const data = await response.json();
      
      setUsers(prev => append ? [...prev, ...data.results] : data.results);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const filteredUsers = users.filter(user => {
    const fullName = `${user.name.first} ${user.name.last}`.toLowerCase();
    return fullName.includes(searchTerm.toLowerCase()) || 
           user.email.toLowerCase().includes(searchTerm.toLowerCase());
  });

  const handleRefresh = () => {
    setPage(1);
    fetchUsers(1, false);
  };

  const handleLoadMore = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    fetchUsers(nextPage, true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-6">
        <div>
          <h1 className="text-4xl font-black text-slate-900 dark:text-white tracking-tight">
            User Intelligence
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1 font-medium">
            Aggregating <span className="text-blue-600 dark:text-blue-400 font-bold">{users.length}</span> global data points
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
          <div className="relative w-full sm:w-64 md:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input
              type="text"
              placeholder="Filter by name or email..."
              className="w-full pl-12 pr-4 py-3 bg-white dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-800 rounded-2xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 outline-hidden dark:text-white transition-all shadow-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="flex gap-2">
            <button 
              onClick={() => setShowStats(!showStats)}
              className={`p-3 rounded-2xl transition-all border-2 ${showStats ? 'bg-slate-900 border-slate-900 text-white' : 'bg-white border-slate-100 text-slate-600 dark:bg-slate-800 dark:border-slate-800 dark:text-slate-300'}`}
              title="Toggle Analytics"
            >
              <BarChart3 size={24} />
            </button>

            <button 
              onClick={handleRefresh}
              className="flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-2xl transition-all shadow-lg shadow-blue-500/25 active:scale-95 whitespace-nowrap"
            >
              <RefreshCw size={20} className={loading ? 'animate-spin' : ''} />
              Re-Generate
            </button>
          </div>
        </div>
      </div>

      {showStats && <StatsDashboard users={users} />}

      {error && (
        <div className="p-6 bg-red-50 border-2 border-red-100 text-red-600 rounded-3xl mb-8 flex items-center gap-3">
          <div className="bg-red-600 text-white p-1 rounded-full">!</div>
          <span className="font-bold">Error: {error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {filteredUsers.map((user) => (
          <UserCard 
            key={user.login.uuid} 
            user={user} 
            onClick={() => setSelectedUser(user)}
          />
        ))}
      </div>

      {selectedUser && (
        <UserModal 
          user={selectedUser} 
          onClose={() => setSelectedUser(null)} 
        />
      )}

      {!loading && filteredUsers.length === 0 && (
        <div className="text-center py-32 bg-slate-50 dark:bg-slate-900/50 rounded-[3rem] border-4 border-dashed border-slate-200 dark:border-slate-800">
          <p className="text-slate-400 dark:text-slate-500 text-xl font-bold">No matches found for "{searchTerm}"</p>
        </div>
      )}

      {loading && users.length === 0 && (
        <div className="flex flex-col items-center justify-center py-32 gap-4">
          <div className="relative">
            <div className="w-16 h-16 border-4 border-blue-600/20 border-t-blue-600 rounded-full animate-spin"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-8 h-8 border-4 border-purple-600/20 border-b-purple-600 rounded-full animate-spin-reverse"></div>
            </div>
          </div>
          <p className="font-black text-slate-400 animate-pulse tracking-widest text-xs uppercase">Initializing Stream...</p>
        </div>
      )}

      <div className="mt-16 flex justify-center pb-20">
        <button
          onClick={handleLoadMore}
          disabled={loading}
          className="group flex items-center gap-3 px-12 py-4 bg-white dark:bg-slate-800 border-2 border-slate-100 dark:border-slate-800 text-slate-700 dark:text-slate-200 font-black rounded-2xl transition-all shadow-xl hover:shadow-2xl hover:border-blue-500 disabled:opacity-50"
        >
          {loading && users.length > 0 ? (
            <Loader2 className="animate-spin" size={24} />
          ) : (
            <>
              Load More
              <div className="w-6 h-6 bg-slate-100 dark:bg-slate-700 rounded-lg flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors">
                +
              </div>
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default UserList;
