import React from 'react';

export const StatCard = ({ title, value, subtitle, icon: Icon, isPositive, extraClass = "" }) => {
  return (
    <div className={`bg-white p-6 rounded-2xl shadow-sm border border-slate-100 ${extraClass}`}>
      <div className="flex justify-between items-start mb-4">
        <div>
          <p className="text-slate-500 text-sm font-medium tracking-wide uppercase mb-1">{title}</p>
          <h2 className="text-4xl font-bold text-primary-navy">{value}</h2>
        </div>
        {Icon && (
          <div className="p-3 bg-slate-50 rounded-xl text-slate-400">
            <Icon className="w-6 h-6" />
          </div>
        )}
      </div>
      <div className={`text-sm font-medium flex items-center ${isPositive ? 'text-primary-teal' : 'text-red-500'}`}>
        {isPositive && <span className="mr-1">↗</span>}
        {!isPositive && isPositive !== undefined && <span className="mr-1">!</span>}
        {subtitle}
      </div>
    </div>
  );
};
