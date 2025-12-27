const Badge = ({ children, variant = 'default', className = '' }) => {
  const variants = {
    default: 'bg-cream-200 text-coffee-800',
    success: 'bg-sage-100 text-sage-800',
    warning: 'bg-amber-100 text-amber-800',
    danger: 'bg-red-100 text-red-800',
    info: 'bg-blue-100 text-blue-800',
    tea: 'bg-green-100 text-green-800',
    coffee: 'bg-coffee-100 text-coffee-800',
    snacks: 'bg-orange-100 text-orange-800',
  };

  return (
    <span
      className={`
        inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium
        ${variants[variant]}
        ${className}
      `}
    >
      {children}
    </span>
  );
};

export default Badge;
