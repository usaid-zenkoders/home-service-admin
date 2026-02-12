import {
  UseFormRegister,
  UseFormWatch,
  UseFormSetValue,
  FieldErrors,
  Control,
} from "react-hook-form";
import { StringOrNull, NumberOrNull } from "../common";
import { IPropertySpace } from "../space";

export type AddProperyFormType = {
  name: string;
  type: string;
  otherType: StringOrNull;
  matterportLink: StringOrNull;
  squareFootage: NumberOrNull;
  floors: string[];
  country: string;
  bedroom: NumberOrNull;
  bathroom: NumberOrNull;
  city: string;
  address: string;
  zipcode: StringOrNull;
  floorInput?: string;
};

export interface AddPropertyCommonProps {
  register: UseFormRegister<AddProperyFormType>;
  watch: UseFormWatch<AddProperyFormType>;
  setValue: UseFormSetValue<AddProperyFormType>;
  control?: Control<AddProperyFormType>;
  errors: FieldErrors<AddProperyFormType>;
}

export interface IProperty {
  id: string;
  createdAt: string;
  name: string;
  squareFootage: number;
  address: string;
  location: string;
  zipcode: StringOrNull;
  matterportLink: StringOrNull;
  country: string;
  city: string;
  floors: IPropertyFloor[];
  type: string;
  spaces: IPropertySpace[];
}

export interface IPropertyFloor {
  id: string;
  name: string;
}
