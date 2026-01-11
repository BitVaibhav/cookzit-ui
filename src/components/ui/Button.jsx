import React from 'react';

const Button = ({
    children,
    variant = 'primary',
    className = '',
    ...props
}) => {
    const baseClass = 'inline-flex items-center justify-center px-4 py-2 rounded-lg font-medium transition-colors duration-200 cursor-pointer';
    const variantClass = variant === 'ghost'
        ? 'text-slate-900 hover:bg-slate-100'
        : 'bg-primary text-primary-foreground hover:bg-primary-hover shadow-sm hover:shadow';

    return (
        <button className={`${baseClass} ${variantClass} ${className}`} {...props}>
            {children}
        </button>
    );
};

export default Button;
