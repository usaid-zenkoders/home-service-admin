export const LabelComponent = (props: {
  name?: string;
  disabled?: boolean;
  label: string;
  isRequired: boolean;
}) => (
  <div className="flex gap-1">
    <label
      htmlFor={props?.name}
      className={`text-sm font-normal  ${props.disabled ? "opacity-30" : ""} truncate`}
    >
      {props?.label}
    </label>
    {props?.isRequired && <span className="text-red-500">*</span>}
  </div>
);
