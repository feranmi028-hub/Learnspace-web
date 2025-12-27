
import React from 'react';

interface InputFieldProps extends React.InputHTMLAttributes<HTMLInputElement | HTMLTextAreaElement> {
  label: string;
  id: string;
  as?: 'input' | 'textarea';
}

const InputField: React.FC<InputFieldProps> = ({ label, id, as = 'input', ...props }) => {
  const commonStyles = "block w-full px-4 py-3 mt-2 text-slate-700 bg-white border border-slate-300 rounded-md focus:border-sky-500 focus:ring-sky-500 focus:outline-none focus:ring focus:ring-opacity-40";
  
  const InputComponent = as === 'textarea' ? 'textarea' : 'input';

  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-slate-700">
        {label}
      </label>
      <InputComponent id={id} className={commonStyles} {...props} />
    </div>
  );
};

export default InputField;
