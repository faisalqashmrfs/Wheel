type InputProps = {
  type: string;
  placeholder: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  style?: string; 
};

function Input({ type, placeholder, value, onChange, style }: InputProps) {
  return (
    <div className="border-b-1 border-dark text-dark">
      <input
        dir={`${placeholder == "الاسم الكامل" ? "rtl" : ''}`}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={style}
      />
    </div>
  );
}

export default Input;
