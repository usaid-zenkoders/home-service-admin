"use client";
import { RadioGroup, RadioGroupItem } from "@/src/components/ui/radio-group";
import { dummyItems } from "@/src/types/constants/property/items";

const SpaceSelector = ({
  className,
  labelClassName,
  itemClassName,
}: {
  className?: string;
  labelClassName?: string;
  itemClassName?: string;
}) => {
  return (
    <RadioGroup className={` ${className}`}>
      {Object.entries(dummyItems).map(([category, items]) => {
        if (!items?.length) return null;

        return (
          <div key={category} className=" border-primary-30  ">
            <label
              key={category}
              htmlFor={`radio-${category}`}
              className={`flex items-center justify-between pl-8 pr-4 py-4 text-sm cursor-pointer hover:bg-primary-20/50 border-b-2 ${labelClassName}`}
            >
              <span className="text-base font-medium ">{category}</span>
              <RadioGroupItem
                value={category}
                id={`radio-${category}`}
                className="w-5 h-5 border-2 data-[state=checked]:border-primary border-gray-300 rounded-full cursor-pointer"
              />
            </label>

            {/* Items */}
            <div>
              {items.map((item) => (
                <label
                  key={item.id}
                  htmlFor={`radio-${item.id}`}
                  className={`flex items-center justify-between pl-8 pr-4 py-4 text-sm cursor-pointer hover:bg-primary-20/50 ${itemClassName}`}
                >
                  <span className="text-[#51595A] text-base">{item.name}</span>

                  <RadioGroupItem
                    value={item.id}
                    id={`radio-${item.id}`}
                    className="w-5 h-5 border-2 data-[state=checked]:border-primary border-gray-300 rounded-full cursor-pointer"
                  />
                </label>
              ))}
            </div>
          </div>
        );
      })}
    </RadioGroup>
  );
};

export default SpaceSelector;
