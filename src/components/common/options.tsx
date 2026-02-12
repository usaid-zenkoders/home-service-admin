import { useState } from "react";
import { Button } from "../ui/button";
import { LabelComponent } from "./form-components/label-component";
import clsx from "clsx";
import { ISelectItems } from "./single-select-component";

interface OptionsProp {
  label?: string;
  isRequired?: boolean;
  options: ISelectItems[];
  className?: string;
}

export const Options = ({
  isRequired,
  label,
  options,
  className,
}: OptionsProp) => {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <div className="flex flex-col">
      {label && (
        <LabelComponent isRequired={isRequired ?? false} label={label} />
      )}

      <div className="grid grid-cols-2 gap-x-2 mt-1">
        {options.map(({ label, value }) => {
          const isSelected = selected === value;

          return (
            <div className="rounded-xl" key={value}>
              <Button
                type="button"
                onClick={() => setSelected(value)}
                className={clsx(
                  "w-full py-5! border bg-secondary-light/60",
                  className,
                  isSelected &&
                    "border-primary text-primary bg-secondary-light hover:bg-secondary-light hover:text-primary",
                )}
                variant="outline"
              >
                {label}
              </Button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
