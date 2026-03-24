import React from 'react';
import { Stethoscope, User, Bell, PlusSquare } from 'lucide-react';

export const Navigation = ({ view, setView }) => {
  return (
    <nav className="w-64 bg-slate-50 border-r border-slate-200 h-screen flex flex-col fixed left-0 top-0">
      <div className="p-6">
        <h1 className="text-2xl font-bold text-primary-navy tracking-tight">Clinical Precision</h1>
      </div>

      <div className="px-6 mb-8 flex items-center space-x-3">
        <div className="w-10 h-10 rounded-full bg-slate-300 overflow-hidden">
          <img src="https://i.pravatar.cc/150?img=11" alt="Doctor profile" className="w-full h-full object-cover" />
        </div>
        <div>
          <h3 className="text-sm font-semibold text-primary-navy">Dr. Julian Vance</h3>
          <p className="text-xs text-slate-500">Regional Transplant Lead</p>
        </div>
      </div>

      <div className="flex px-4 mb-4">
        {/* Role Switcher Toggle */}
        <div className="w-full bg-slate-200 p-1 rounded-lg flex text-sm shadow-inner">
          <button
            className={`flex-1 py-1.5 rounded-md font-medium transition-colors ${view === 'hospital' ? 'bg-white text-primary-navy shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            onClick={() => setView('hospital')}
          >
            Dashboard
          </button>
          <button
            className={`flex-1 py-1.5 rounded-md font-medium transition-colors ${view === 'donor' ? 'bg-white text-primary-navy shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            onClick={() => setView('donor')}
          >
            Donor Portal
          </button>
        </div>
      </div>

      <ul className="flex-1 px-4 space-y-2">
        <li>
          <a href="#" className="flex items-center space-x-3 px-3 py-2 bg-white text-primary-navy rounded-lg font-medium shadow-sm border border-slate-100">
            <User className="w-4 h-4 text-primary-teal" />
            <span>Overview</span>
          </a>
        </li>
      </ul>

      <div className="p-4">
        <button className="w-full bg-primary-navy hover:bg-slate-800 text-white font-medium py-3 rounded-lg flex items-center justify-center space-x-2 transition-colors">
          <PlusSquare className="w-4 h-4" />
          <span>Emergency Match</span>
        </button>
      </div>
    </nav>
  );
};
