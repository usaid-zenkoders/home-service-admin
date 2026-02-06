import React from 'react';

interface CustomInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  required?: boolean;
  error?: boolean;
  helperText?: string;
  divClassName?: string;
  disableAll?: boolean;
}

const Input: React.FC<CustomInputProps> = ({
  label,
  required,
  className,
  error,
  helperText,
  divClassName,
  disableAll,
  ...rest
}) => {
  return (
    <div className={`flex flex-col gap-2 ${divClassName}`}>
      <div className='flex gap-1'>
        <label
          className={`text-sm font-normal  ${disableAll && 'text-[#B2B0B2]'}`}
        >
          {label}
        </label>
        {required && <span className='text-red-500'>*</span>}
      </div>
      <input
        className={`border rounded-lg p-4 focus:outline-primary duration-200 ${className} `}
        {...rest}
      />
      {error && <p className={`text-red-500 text-sm`}>{helperText}</p>}
    </div>
  );
};

export default Input;
