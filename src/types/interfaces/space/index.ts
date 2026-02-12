import { IProperty, IPropertyFloor } from "../property";

export interface CreateSpaceType {
  name: string;
  floorId: string;
}

export interface IPropertySpace {
  id: string;
  name: string;
  floorId: string;
  propertyId: string;
  parentSpaceId: string | null;
  subSpaces?: Partial<IPropertySpace[]>;
  parentSpace?: Partial<IPropertySpace>;
  floor?: IPropertyFloor;
  property: IProperty;
}
