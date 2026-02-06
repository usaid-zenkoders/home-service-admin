import { Dispatch, FC } from 'react';
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';

interface CustomInputProps {
  label?: string;
  error?: string;
  className?: string;
  required?: boolean;
  divClassName?: string;
  value: string | undefined;
  onChange: Dispatch<string | undefined>;
  isFormInput?: boolean;
}

const PhoneNumberInput: FC<CustomInputProps> = ({
  label,
  value,
  error,
  onChange,
  required,
  className,
  divClassName,
  isFormInput,
}) => {
  return (
    <div className={`flex flex-col gap-2 ${divClassName}`}>
      <div className='flex gap-1'>
        <label className='text-sm'>{label}</label>
        {required && <span className='text-red-500'>*</span>}
      </div>
      <PhoneInput
        country={'us'}
        value={value || ''}
        onChange={onChange}
        placeholder='Enter phone number'
        inputProps={{ className: '!ring-0 !outline-0 ml-0' }}
        enableSearch={true}
        buttonClass={`!ring-0 !outline-0 !border-0 ${isFormInput ? '!bg-transparent' : '!bg-white '}  `}
        containerClass={`border rounded-lg p-2 md:p-4 focus:outline-primary duration-200 !ring-0 !outline-0 ${className}  ${isFormInput && 'form-input-phone .selected-flag:hover form-input-phone .selected-flag:focus form-input-phone .flag-dropdown.open .selected-flag'}`}
      />

      {error && <p className='text-red-500 text-sm '>{error}</p>}
    </div>
  );
};

export default PhoneNumberInput;
