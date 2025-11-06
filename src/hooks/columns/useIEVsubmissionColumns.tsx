import { DataTableColumnHeader } from "@/components/common/ui/tables/data-table-column-headers";
import { Checkbox } from "@/components/common/ui/checkbox";
import usePagination from "@/hooks/usePagination";
import { ITableCellMenuItem } from "@/interfaces/general.interface";
import { ColumnDef } from "@tanstack/react-table";
import { useState } from "react";
import TableCellActionMenu from "@/components/common/ui/tables/TableCellActionMenu";
import { IIEVSurveyPayload } from "@/interfaces/responses/iev.interface";
import { formatDate } from "@/utils/DateFormatter";

const useIEVsubmissionColumns = () => {
  const [openDataViewDetails, setOpenDataViewDetails] =
    useState<boolean>(false);
  const [selectedData, setSelectedData] = useState<IIEVSurveyPayload>();
  const { pagination, onPageChange } = usePagination({
    PageNumber: 0,
    PageSize: 10,
  });
  const ievViewColumns: ColumnDef<IIEVSurveyPayload>[] = [
    {
      id: "select",
      header: ({ table }) => (
        <Checkbox
          checked={
            table.getIsAllPageRowsSelected()
              ? true
              : table.getIsSomePageRowsSelected()
              ? "indeterminate"
              : false
          }
          onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
          aria-label="Select all"
          className="translate-y-[2px] w-4 h-4 border-[1.5px] border-[#636363]"
        />
      ),
      cell: ({ row }) => (
        <Checkbox
          checked={row.getIsSelected()}
          onCheckedChange={(value) => row.toggleSelected(!!value)}
          aria-label="Select row"
          className="translate-y-[2px] w-4 h-4 border-[1.5px] border-[#636363] mr-6"
        />
      ),
      enableSorting: false,
      enableHiding: false,
    },
    {
      id: "houseNumber",
      accessorFn: (row) => row.household?.houseNumber,
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="HOUSE NUMBER" />
      ),
      cell: ({ row }) => {
        const houseNumber = row.getValue("houseNumber") as string;
        return <span className="uppercase">{houseNumber || "N/A"}</span>;
      },
    },
    {
      id: "state",
      accessorFn: (row) => row.settlement?.state,
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="STATE" />
      ),
      cell: ({ row }) => {
        const state = row.getValue("state") as string;
        return <span className="uppercase">{state || "N/A"}</span>;
      },
    },
    {
      id: "lga",
      accessorFn: (row) => row.settlement?.lga,
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="LGA" />
      ),
      cell: ({ row }) => {
        const lga = row.getValue("lga") as string;
        return <span className="uppercase">{lga || "N/A"}</span>;
      },
    },
    {
      id: "ward",
      accessorFn: (row) => row.settlement?.ward,
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="WARD" />
      ),
      cell: ({ row }) => {
        const ward = row.getValue("ward") as string;
        return <span className="uppercase">{ward || "N/A"}</span>;
      },
    },

    {
      id: "enumerator",
      accessorFn: (row) => row.enumerator?.name,
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="SUBMITTED BY" />
      ),
      cell: ({ row }) => {
        const enumerator = row.getValue("enumerator") as string;
        return <span className="uppercase">{enumerator || "N/A"}</span>;
      },
    },
    {
      accessorKey: "createdAt",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="DATE SUBMITTED" />
      ),
      cell: ({ row }) => {
        const dateSubmitted = row.getValue("createdAt") as string;
        return (
          <span className="uppercase">
            {formatDate(new Date(dateSubmitted)) || "N/A"}
          </span>
        );
      },
    },
    {
      accessorKey: "actions",
      header: ({ column }) => (
        <DataTableColumnHeader
          column={column}
          showOrdering={false}
          title="ACTIONS"
        />
      ),
      cell: ({ row }) => {
        const data = row.original;

        const menuItems: ITableCellMenuItem[] = [
          {
            label: "View Application",
            labelClassName: "uppercase",
            handleClick: () => {
              setSelectedData(data);
              setOpenDataViewDetails(true);
            },
          },
        ];
        return <TableCellActionMenu menuItems={menuItems} />;
      },
    },
  ];

  return {
    ievViewColumns,
    openDataViewDetails,
    setOpenDataViewDetails,
    selectedData,
    pagination,
    onPageChange,
  };
};

export default useIEVsubmissionColumns;
