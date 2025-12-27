import { FiInbox } from 'react-icons/fi';

const EmptyState = ({
  icon: Icon = FiInbox,
  title = 'No data found',
  description = '',
  action,
}) => {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4">
      <div className="w-16 h-16 bg-cream-100 rounded-full flex items-center justify-center mb-4">
        <Icon className="w-8 h-8 text-coffee-400" />
      </div>
      <h3 className="text-lg font-medium text-coffee-900 mb-1">{title}</h3>
      {description && (
        <p className="text-coffee-500 text-center max-w-sm">{description}</p>
      )}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
};

export default EmptyState;
