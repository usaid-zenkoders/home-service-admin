"use client";

import React, { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export type Column<T> = {
  header: string;
  accessor: keyof T | string;
  width?: string;
  render?: (row: T) => React.ReactNode;
};

interface GenericTableProps<T> {
  columns: Column<T>[];
  data: T[];
  pageSize?: number;
}

export function GenericTable<T extends Record<string, unknown>>({
  columns,
  data,
  pageSize = 6,
}: GenericTableProps<T>) {
  const [page, setPage] = useState(1);

  const totalPages = Math.ceil(data.length / pageSize);

  const paginatedData = useMemo(() => {
    const start = (page - 1) * pageSize;
    return data.slice(start, start + pageSize);
  }, [page, data, pageSize]);

  return (
    <div className="w-full">
      {/* Table */}
      <div className="border rounded-xl overflow-hidden bg-white">
        <table className="w-full">
          <thead className="bg-secondary-light">
            <tr>
              {columns.map((col, i) => (
                <th
                  key={i}
                  className="text-left px-4 py-3 font-normal text-[#626D6F]"
                  style={{ width: col.width }}
                >
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {paginatedData.map((row, rowIndex) => (
              <tr
                key={rowIndex}
                className="border-t hover:bg-gray-50 transition"
              >
                {columns.map((col, colIndex) => (
                  <td
                    key={colIndex}
                    className="px-4 py-4 text-sm max-w-20 sm:max-w-50 "
                  >
                    {col.render
                      ? col.render(row)
                      : (row[col.accessor as keyof T] as React.ReactNode)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex justify-end items-center gap-2 mt-4">
        <button
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          className="p-2 border rounded-md disabled:opacity-40"
          disabled={page === 1}
        >
          <ChevronLeft size={16} />
        </button>

        {Array.from({ length: totalPages }).map((_, i) => (
          <button
            key={i}
            onClick={() => setPage(i + 1)}
            className={`px-3 py-1 rounded-md border ${
              page === i + 1
                ? "bg-primary text-white"
                : "bg-white hover:bg-gray-100"
            }`}
          >
            {i + 1}
          </button>
        ))}

        <button
          onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          className="p-2 border rounded-md disabled:opacity-40"
          disabled={page === totalPages}
        >
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
}
