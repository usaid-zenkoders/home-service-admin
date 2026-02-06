import { FC } from 'react';
import Input from './input-field';

export interface TimeInputProps {
  label?: string;
  required?: boolean;
  name: string;
  placeHolder?: string;
  value: string;
  error?: boolean;
  helperText?: string;
  handleTime: (time: string) => void;
}

const TimeInput: FC<TimeInputProps> = ({
  label,
  required,
  value,
  error,
  helperText,
  handleTime,
}) => {
  return (
    <div>
      {label && (
        <div className='flex flex-row gap-x-1'>
          {label && (
            <label className='text-sm font-normal '>{label}&nbsp;</label>
          )}
          <p>{required && <span className='text-red-500'>*</span>}</p>
        </div>
      )}
      <Input
        type='time'
        placeholder='HH:mm'
        step='60'
        pattern='[0-9]{2}:[0-9]{2}'
        value={value}
        onChange={e => handleTime(e.target.value)}
      />
      {error && (
        <p
          className={`flex items-start text-xs font-normal  ${
            error ? 'text-red-500 pt-1' : 'text-error'
          }`}
        >
          {helperText}
        </p>
      )}
    </div>
  );
};

export default TimeInput;
