import DateInput from "@/src/components/common/form-components/date-input";
import TextArea from "@/src/components/common/form-components/text-area-input";
import { Button } from "@/src/components/ui/button";

const ItemInfoForm = () => {
  return (
    <div className="border rounded-md mt-0 lg:mt-2 p-4">
      <div className="flex flex-col gap-4  p-4 rounded-md bg-secondary-light">
        <TextArea
          label="Description"
          className=" placeholder:text-grey-50 bg-white min-h-25! "
          placeholder="Write details about the item"
        />
        <div className="flex justify-between gap-4">
          <DateInput label="Date Purchased" placeholder="Select" />
          <DateInput label="Warranty Expiration" placeholder="Select" />
        </div>
        <div className="flex w-full justify-end">
          <div className="flex gap-4">
            <Button className="py-3! text-black bg-white border border-primary hover:bg-white">
              Cancel
            </Button>
            <Button className="py-3!">Save</Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ItemInfoForm;
