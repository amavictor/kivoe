import React from 'react';

export const Button = ({
  children,
  onClick,
  className = "",
  disabled = false,
  type = "button",
  ...props
}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`flex w-full items-center justify-center cursor-pointer gap-2 bg-primary text-white !px-6 !py-2 !text-xs rounded-xl transition-all duration-300 ease-in-out hover:opacity-90 hover:scale-[0.98] active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
