import { icons } from "lucide-react";
/*************************** QUERY PARAMS PROPS ********************************/
export type ParseQueryParams = Record<
  string | symbol | number,
  string | string[] | boolean
>;
/****************************** LOADING PROPS ******************************/
export interface ILoadingProps {
  color?: string;
  size?: number;
}
/****************************** PAGINATION PROPS ******************************/
export interface IPagination {
  PageNumber: number;
  PageSize: number;
}
export interface ITableCellMenuItem {
  label: string;
  labelClassName?: string;
  icon?: keyof typeof icons;
  iconClassName?: string;
  iconPosition?: "left" | "right";
  iconColor?: string;
  handleClick: () => void;
}

export interface IconProps {
  name: keyof typeof icons;
  color?: string;
  size?: number;
  className?: string;
  handleClick?: () => void;
}
export interface ITableCellActionMenuProps {
  menuLabel?: string;
  triggerClassName?: string;
  menuItems: ITableCellMenuItem[];
}

export type IBaseQueryParams = {
  PageNumber?: number;
  PageSize?: number;
  Search?: string;
  Sort?: string;
  FilterBy?: string;
  StartDate?: string;
  EndDate?: string;
};
export type IErrors = {
  attemptedValue: string | null;
  customState: string | null;
  errorCode: string;
  errorMessage: string;
  message: string;
  propertyName: string;
  severity: number;
  formattedMessagePlaceholderValues: {
    PropertyName: string;
    PropertyPath: string;
    PropertyValue: string | null;
  };
};

export type ISuccessResponse = {
  statusCode: number;
  message: string;
  error: IErrors[] | null | undefined;
};
