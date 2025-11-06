import { FiThumbsDown } from "react-icons/fi";

interface StatsCardProps {
  title: string;
  value: number;
  backgroundColor: string;
  isGreenThumb?: boolean;
}

export const StatsCard = ({
  title,
  value,
  backgroundColor,
  isGreenThumb = false,
}: StatsCardProps) => {
  return (
    <div className={`rounded-lg p-6 ${backgroundColor} text-white relative`}>
      <div className="mb-4">
        <div
          className={`w-8 h-8 rounded-full flex items-center justify-center ${
            isGreenThumb ? "bg-green-800" : "bg-white"
          }`}
        >
          <FiThumbsDown
            className={`w-4 h-4 ${
              isGreenThumb ? "text-white" : "text-gray-500"
            }`}
          />
        </div>
      </div>
      <h2 className="text-4xl font-bold font-poppins">{value}</h2>
      <p className="mt-2 text-sm opacity-90 font-poppins">{title}</p>
    </div>
  );
};
