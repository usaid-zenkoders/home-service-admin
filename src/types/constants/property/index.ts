import { AddProperyFormType } from "../../interfaces/property";

export const PROPERTY_TYPE_OPTIONS = [
  { label: "House", value: "House" },
  { label: "Apartment", value: "Apartment" },
  { label: "Building", value: "Building" },
  { label: "Other", value: "Other" },
];
export const FLOOR_OPTIONS = [
  { value: "floor_one", label: "Floor 1" },
  { value: "floor_two", label: "Floor 2" },
  { value: "floor_three", label: "Floor 3" },
];

export enum PROPERTY_TABS_ENUM {
  SPACE = "space",
  ITEMS = "items",
  SYSTEMS = "systems",
  PROPERTY_ACCESS = "property access",
}

export const ADD_PROPERTY_FORM_DEFAULT_VALUES: AddProperyFormType = {
  name: "",
  type: "",
  otherType: null,
  matterportLink: "",
  squareFootage: null,
  floors: [],
  bathroom: null,
  bedroom: null,
  address: "",
  city: "",
  country: "",
  zipcode: "",
  floorInput: "",
};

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

export const ASSIGN_PROPERTY_ROLES = [
  { value: "homeowner", label: "Homeowner" },
  { value: "propertyManager", label: "Property Manager" },
];
