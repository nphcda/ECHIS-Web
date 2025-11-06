import { useCallback, useState } from "react";

export default function useSelectedTablesRows<T>() {
  const [selectedRows, setSelectedRows] = useState<T[]>([]);

  const onSelectedRowsChange = useCallback((data: T[]) => {
    setSelectedRows(data);
  }, []);

  return { selectedRows, setSelectedRows, onSelectedRowsChange };
}
