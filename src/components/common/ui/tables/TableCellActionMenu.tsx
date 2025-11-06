import Icon from "@/components/common/ui/Icon";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/common/ui/dropdown-menu";
import { ITableCellActionMenuProps } from "@/interfaces/general.interface";
import { cn } from "@/lib/utils";
import { MoreVertical } from "lucide-react";

const TableCellActionMenu = ({
  menuLabel,
  menuItems,
  triggerClassName,
}: ITableCellActionMenuProps) => {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="w-full">
        <div className="flex justify-end">
          <MoreVertical
            className={cn("h-4 w-4 text-[#1FD951]", triggerClassName)}
          />
        </div>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" /* align="center" */ forceMount>
        {menuLabel && (
          <DropdownMenuLabel className="font-normal rounded">
            {menuLabel}
          </DropdownMenuLabel>
        )}
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          {menuItems.map((menuItem, i) => (
            <DropdownMenuItem
              key={i}
              onClick={menuItem.handleClick}
              className="w-full"
            >
              <div className="flex justify-between items-center w-full space-x-10">
                {menuItem.icon && menuItem.iconPosition === "left" && (
                  <DropdownMenuShortcut>
                    <Icon
                      name={menuItem.icon}
                      color={menuItem.iconColor}
                      className={menuItem.iconClassName}
                      size={24}
                    />
                  </DropdownMenuShortcut>
                )}
                <span
                  className={cn(
                    "text-[10px] tracking-wider font-normal flex-1",
                    menuItem.labelClassName
                  )}
                >
                  {menuItem.label}
                </span>
                {menuItem.icon && menuItem.iconPosition === "right" && (
                  <DropdownMenuShortcut>
                    <Icon
                      name={menuItem.icon}
                      color={menuItem.iconColor}
                      className={menuItem.iconClassName}
                      size={24}
                    />
                  </DropdownMenuShortcut>
                )}
              </div>
            </DropdownMenuItem>
          ))}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default TableCellActionMenu;
