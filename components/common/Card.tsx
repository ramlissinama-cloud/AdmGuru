
import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  title?: string;
  actions?: React.ReactNode;
}

const Card: React.FC<CardProps> = ({ children, className = '', title, actions }) => {
  return (
    <div className={`bg-white dark:bg-slate-800 shadow-md rounded-lg overflow-hidden ${className}`}>
      {(title || actions) && (
        <div className="p-4 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center">
          {title && <h2 className="text-xl font-bold text-slate-800 dark:text-slate-200">{title}</h2>}
          {actions && <div className="flex gap-2">{actions}</div>}
        </div>
      )}
      <div className="p-4">
        {children}
      </div>
    </div>
  );
};

export default Card;
