import React from 'react';

export const EmptyState = ({ icon: Icon, title, description, action }) => {
  return (
    <div className="flex-col flex-center text-center p-8 glass-panel my-4">
      {Icon && <div className="text-primary mb-4 p-4 bg-primary-dim rounded-full flex-center"><Icon size={48} /></div>}
      <h3 className="text-xl mb-2 font-bold">{title}</h3>
      <p className="text-muted mb-6">{description}</p>
      {action && <div>{action}</div>}
    </div>
  );
};
