const ItemInfo = () => {
  return (
    <div className="border rounded-md mt-0 lg:mt-2">
      <div className="flex flex-col gap-2 p-4">
        <h1>Description</h1>
        <p className="text-foreground-extra-light text-sm tracking-wide">
          Digital shower controller for regulating water temperature and flow.
          Installed in the bathroom wall panel and connected to the main shower
          unit. Supports preset temperature settings and child safety lock.
        </p>
        <div className="flex justify-between max-w-full 2xl:max-w-1/2">
          <div className="flex flex-col gap-2">
            <h1>Date Purchased</h1>
            <p className="text-foreground-extra-light text-sm ">08 Aug 2023</p>
          </div>
          <div className="flex flex-col gap-2">
            <h1>Warranty Expiration</h1>
            <p className="text-foreground-extra-light text-sm ">08 Aug 2026</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ItemInfo;
