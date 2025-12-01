import React from 'react';

export const AltButton = ({
  children,
  icon,
  imgSrc,
  imgAlt = "icon",
  onClick,
  className = "",
  iconClassName = "w-5 h-5",
  outline = false,
  ...props
}) => {
  const baseStyles = "flex w-full items-center justify-center cursor-pointer gap-2 !px-6 !py-2 rounded-xl transition-all duration-300 ease-in-out hover:scale-[0.98] active:scale-95";
  const variantStyles = outline
    ? "border border-border bg-transparent hover:bg-main-gray"
    : "bg-main-gray hover:opacity-80";

  return (
    <div
      onClick={onClick}
      className={`${baseStyles} ${variantStyles} ${className}`}
      {...props}
    >
      {imgSrc && (
        <img src={imgSrc} alt={imgAlt} className={iconClassName} />
      )}


      {icon && !imgSrc && (
        <span className={`transition-all duration-300 ${iconClassName}`}>
          {icon}
        </span>
      )}

      <p className="transition-all duration-300 !text-xs">{children}</p>
    </div>
  );
};
