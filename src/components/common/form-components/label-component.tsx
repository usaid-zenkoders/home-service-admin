export const LabelComponent = (props: {
  name?: string;
  disabled?: boolean;
  label: string;
  isRequired: boolean;
  className?: string;
}) => (
  <div className="flex gap-1">
    <label
      htmlFor={props?.name}
      className={`text-sm   ${props.disabled ? "opacity-30" : ""} truncate ${props.className}`}
    >
      {props?.label}
    </label>
    {props?.isRequired && <span className="text-red-500">*</span>}
  </div>
);
