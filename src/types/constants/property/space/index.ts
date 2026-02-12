export const PRE_LISTED_SPACES = [
  "Hallway",
  "Mechanical Room",
  "Kitchen",
  "Laundry Room",
  "Closet",
];

export enum SPACE_DETAILS_TABS_ENUM {
  ITEMS = "Items",
  SUB_SPACE = "Sub-Space",
}
export const SPACE_DETAILS_TABS: {
  label: string;
  value: SPACE_DETAILS_TABS_ENUM;
}[] = [
  {
    label: "Items",
    value: SPACE_DETAILS_TABS_ENUM.ITEMS,
  },
  {
    label: "Sub-Space",
    value: SPACE_DETAILS_TABS_ENUM.SUB_SPACE,
  },
];
