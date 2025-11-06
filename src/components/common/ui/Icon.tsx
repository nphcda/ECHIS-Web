import { IconProps } from "@/interfaces/general.interface";
import { icons } from "lucide-react";

const Icon: React.FC<IconProps> = ({
  name,
  color = "currentColor",
  size = 24,
  className,
  handleClick,
}) => {
  const LucideIconComponent = icons[name];

  if (!LucideIconComponent) {
    console.error(`Icon '${name}' not found.`);
    return null;
  }

  return (
    <LucideIconComponent
      color={color}
      size={size}
      className={className}
      onClick={handleClick}
    />
  );
};

export default Icon;
