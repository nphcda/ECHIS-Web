import React from "react";
import DatePicker, {
  DatePickerProps as ReactDatePickerProps,
} from "react-datepicker";
import clsx from "clsx";
import "react-datepicker/dist/react-datepicker.css";

type CustomDatePickerProps = {
  calendarClassName?: string;
  inputClassName?: string;
  dayClassName?: string | ((date: Date) => string);
  headerClassName?: string;
  weekDayClassName?: string;
} & ReactDatePickerProps;

const CustomDatePicker: React.FC<CustomDatePickerProps> = ({
  calendarClassName = "",
  inputClassName = "",
  dayClassName,
  headerClassName = "",
  weekDayClassName = "",
  ...props
}) => {
  return (
    <DatePicker
      {...props}
      className={clsx(
        "border rounded p-2 focus:outline-none focus:ring-1",
        inputClassName
      )}
      calendarClassName={clsx("shadow-lg rounded-md p-2", calendarClassName)}
      dayClassName={(date) =>
        clsx(
          "rounded-full w-8 h-8 flex items-center justify-center hover:bg-gray-100 hover:text-white",
          typeof dayClassName === "function" ? dayClassName(date) : dayClassName
        )
      }
      renderCustomHeader={({
        date,
        decreaseMonth,
        increaseMonth,
        prevMonthButtonDisabled,
        nextMonthButtonDisabled,
      }) => (
        <div className={clsx("flex justify-between p-2", headerClassName)}>
          <button
            onClick={decreaseMonth}
            disabled={prevMonthButtonDisabled}
            className="p-1 hover:bg-gray-100 rounded"
          >
            {"<"}
          </button>
          <span className="font-medium">
            {date.toLocaleDateString(undefined, {
              year: "numeric",
              month: "long",
            })}
          </span>
          <button
            onClick={increaseMonth}
            disabled={nextMonthButtonDisabled}
            className="p-1 hover:bg-gray-100 rounded"
          >
            {">"}
          </button>
        </div>
      )}
      weekDayClassName={() =>
        clsx("text-sm font-medium bg-[red]", weekDayClassName)
      }
    />
  );
};

export default CustomDatePicker;
