import React from "react";

const SimpleTable = ({
  columns,
  children,
}: {
  columns: { title: string; key: string }[];
  children: React.ReactNode;
}) => {
  return (
    <table className="w-full table-auto">
      <thead>
        <tr>
          {columns.map((column) => (
            <th
              key={column.key}
              className="border-b-2 py-4 px-2 leading-7 first:ps-0 last:pe-0"
            >
              <p className="font-bold uppercase text-left text-nowrap">
                {column.title}
              </p>
            </th>
          ))}
        </tr>
      </thead>
      <tbody>{children}</tbody>
    </table>
  );
};

export default SimpleTable;
