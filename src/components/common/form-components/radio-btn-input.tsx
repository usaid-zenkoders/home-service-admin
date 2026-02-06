import { RadioButtonInputProps } from '@/common/types/interfaces/project/property-management';
import { FC } from 'react';
import { PiWarningCircleLight } from 'react-icons/pi';

const RadioButtonInput: FC<RadioButtonInputProps> = ({
  fieldDescription,
  error,
  helperText,
  options,
  value,
  onChange,
  onBlur,
  name,
  label,
  required,
  className,
  subText,
  optionDivClassname,
  ...rest
}) => {
  return (
    <div className='flex flex-col gap-2'>
      {label && (
        <div className='flex gap-1'>
          <label className='text-sm'>{label}</label>
          {required && <span className='text-red-500'>*</span>}
        </div>
      )}

      <div className={className}>
        {options.map((option, index) => (
          <div
            className={`flex flex-col gap-y-2 w-full ${optionDivClassname}  `}
            key={index}
          >
            <label
              htmlFor={`radio-${name}-${index}`}
              className={`flex items-center px-2 py-4 rounded-sm w-full cursor-pointer ${value === option.value ? 'border border-blue-500 bg-blue-100' : 'border border-gray-200'} `}
            >
              <input
                id={`radio-${name}-${index}`}
                type='radio'
                name={name}
                value={option.value}
                checked={value === option.value}
                onChange={onChange}
                onBlur={onBlur}
                className='!w-4 !h-4 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500'
                {...rest}
              />
              <div className='pl-2'>
                <span className='w-full py-4 text-sm font-normal text-gray-900 dark:text-gray-300'>
                  {option.label}
                </span>
                {subText && <p className='text-foreground-light'>{subText}</p>}
              </div>
            </label>

            {fieldDescription && (
              <p className='flex gap-1 text-sm text-[#8D9A9B] items-center'>
                <PiWarningCircleLight
                  size={16}
                  className='rotate-180'
                />
                {fieldDescription?.[index]}
              </p>
            )}
          </div>
        ))}
      </div>

      {error && <p className='text-red-500 text-sm'>{helperText}</p>}
    </div>
  );
};

export default RadioButtonInput;
