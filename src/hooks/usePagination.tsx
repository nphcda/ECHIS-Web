import { IPagination } from "@/interfaces/general.interface";
import { useCallback, useState } from "react";

const usePagination = (initialState: IPagination) => {
  const [pagination, setPagination] = useState<IPagination>(initialState);

  const onPageChange = useCallback(
    (PageNumber: number, PageSize: number) => {
      setPagination({ ...pagination, PageNumber, PageSize });
    },
    [pagination]
  );
  return {
    pagination,
    onPageChange,
  };
};

export default usePagination;
