type ButtonProps = {
    label: string;
    onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
    type?: 'button' | 'submit' | 'reset';
    disabled?: boolean;
    className?: string;
    loading?: boolean;
  };
function CustomButton({ label ,onClick, type = 'button', disabled = false, className = '', loading = false }: ButtonProps) {
  return (
     <button
      dir="rtl"
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`bg-primary text-white font-tajawal rounded-[8px] font-bold cursor-pointer ${className} ${disabled || loading ? 'opacity-50 cursor-not-allowed' : ''}`}
    >
        {label}
    </button>
  )
}

export default CustomButton
