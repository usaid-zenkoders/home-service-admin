export const PROPERTY_TYPE_OPTIONS = [
  { id: "house", value: "House" },
  { id: "apartment", value: "Apartment" },
  { id: "building", value: "Building" },
  { id: "other", value: "Other" },
];

export enum PROPERTY_TABS_ENUM {
  SPACE = "space",
  ITEMS = "items",
  SYSTEMS = "systems",
  PROPERTY_ACCESS = "property access",
}

export const PROPERTY_TABS: { label: string; value: PROPERTY_TABS_ENUM }[] = [
  {
    label: "Space",
    value: PROPERTY_TABS_ENUM.SPACE,
  },
  {
    label: "Items",
    value: PROPERTY_TABS_ENUM.ITEMS,
  },
  {
    label: "Systems",
    value: PROPERTY_TABS_ENUM.SYSTEMS,
  },
  {
    label: "Property Access",
    value: PROPERTY_TABS_ENUM.PROPERTY_ACCESS,
  },
];
