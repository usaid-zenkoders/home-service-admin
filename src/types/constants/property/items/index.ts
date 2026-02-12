import { Items } from "@/src/components/common/radiogroup";
import { ISelectItems } from "@/src/components/common/single-select-component";

export const dummyItems: Items = {
  "Floor 1": [
    { id: "b1", name: "Bed" },
    { id: "b2", name: "Wardrobe" },
    { id: "b3", name: "Side Table" },
  ],
  "Floor 2": [
    { id: "k1", name: "Refrigerator" },
    { id: "k2", name: "Microwave" },
    { id: "k3", name: "Dishwasher" },
  ],
  "Floor 3": [
    { id: "l1", name: "Sofa" },
    { id: "l2", name: "TV Unit" },
    { id: "l3", name: "Coffee Table" },
  ],
};

export const DOCUMENT_TYPE_OPTIONS: ISelectItems[] = [
  { value: "invoices", label: "Invoice" },
  { value: "manuals", label: "Manuals" },
  { value: "media", label: "Media" },
];
