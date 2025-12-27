import React from 'react';
import { X, Map, Smartphone, Calendar, Clock, Fingerprint, Globe, Lock, Hash, Navigation, User } from 'lucide-react';

const UserModal = ({ user, onClose }) => {
  if (!user) return null;

  const DetailSection = ({ title, icon: Icon, children }) => (
    <div className="mb-6">
      <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 font-bold text-xs uppercase tracking-widest mb-3">
        <Icon size={14} /> {title}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {children}
      </div>
    </div>
  );

  const DataPoint = ({ label, value, fullWidth = false, link = null }) => (
    <div className={`${fullWidth ? 'sm:col-span-2' : ''} group`}>
      <p className="text-[10px] text-slate-400 uppercase font-bold mb-0.5">{label}</p>
      {link ? (
        <a href={link} target="_blank" rel="noreferrer" className="text-slate-700 dark:text-slate-200 hover:text-blue-600 transition-colors flex items-center gap-1">
          {value} <Navigation size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
        </a>
      ) : (
        <p className="text-slate-700 dark:text-slate-200 break-all">{value || 'N/A'}</p>
      )}
    </div>
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-300">
      <div className="bg-white dark:bg-slate-900 w-full max-w-3xl rounded-[2.5rem] shadow-2xl overflow-hidden relative border border-white/20 animate-in zoom-in-95 duration-300">
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white transition-all hover:rotate-90 z-10"
        >
          <X size={20} />
        </button>

        <div className="flex flex-col md:flex-row h-full max-h-[90vh]">
          {/* Sidebar */}
          <div className="md:w-72 bg-linear-to-b from-slate-900 to-slate-800 p-8 text-white flex flex-col items-center shrink-0">
            <div className="relative group">
              <img 
                src={user.picture.large} 
                alt={user.name.first}
                className="w-40 h-40 rounded-3xl border-4 border-blue-500/30 shadow-2xl mb-6 object-cover"
              />
              <div className="absolute -bottom-2 -right-2 bg-blue-600 p-2 rounded-xl shadow-lg">
                <Globe size={20} />
              </div>
            </div>
            <h2 className="text-2xl font-black capitalize leading-tight">{user.name.title}. {user.name.first} {user.name.last}</h2>
            <p className="text-blue-400 font-mono text-sm mt-2">@{user.login.username}</p>
            
            <div className="mt-8 w-full space-y-3">
              <div className="flex justify-between text-xs border-b border-white/10 pb-2">
                <span className="text-slate-400">GENDER</span>
                <span className="font-bold uppercase">{user.gender}</span>
              </div>
              <div className="flex justify-between text-xs border-b border-white/10 pb-2">
                <span className="text-slate-400">NAT</span>
                <span className="font-bold">{user.nat}</span>
              </div>
              <div className="flex justify-between text-xs border-b border-white/10 pb-2">
                <span className="text-slate-400">ID TYPE</span>
                <span className="font-bold uppercase">{user.id.name || 'NONE'}</span>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 p-8 overflow-y-auto bg-slate-50 dark:bg-slate-900/50">
            <DetailSection title="Personal Information" icon={User}>
              <DataPoint label="Email Address" value={user.email} fullWidth />
              <DataPoint label="Phone Number" value={user.phone} />
              <DataPoint label="Cell Phone" value={user.cell} />
              <DataPoint label="Date of Birth" value={`${new Date(user.dob.date).toLocaleDateString()} (${user.dob.age} years)`} />
              <DataPoint label="Registered" value={`${new Date(user.registered.date).toLocaleDateString()} (${user.registered.age} years ago)`} />
            </DetailSection>

            <DetailSection title="Location Details" icon={Map}>
              <DataPoint label="Street" value={`${user.location.street.number} ${user.location.street.name}`} fullWidth />
              <DataPoint label="City / State" value={`${user.location.city}, ${user.location.state}`} />
              <DataPoint label="Postcode" value={user.location.postcode} />
              <DataPoint 
                label="Coordinates" 
                value={`${user.location.coordinates.latitude}, ${user.location.coordinates.longitude}`} 
                link={`https://www.google.com/maps?q=${user.location.coordinates.latitude},${user.location.coordinates.longitude}`}
                fullWidth 
              />
              <DataPoint label="Timezone" value={`${user.location.timezone.offset} (${user.location.timezone.description})`} fullWidth />
            </DetailSection>

            <DetailSection title="System & Security" icon={Lock}>
              <DataPoint label="UUID" value={user.login.uuid} fullWidth />
              <DataPoint label="Salt" value={user.login.salt} />
              <DataPoint label="Password (Hashed)" value={user.login.password} />
              <DataPoint label="MD5 Hash" value={user.login.md5} fullWidth />
              <DataPoint label="SHA1 Hash" value={user.login.sha1} fullWidth />
              <DataPoint label="SHA256 Hash" value={user.login.sha256} fullWidth />
            </DetailSection>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserModal;
