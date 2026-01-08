import React from 'react';

const DynamicTable = ({ headers, data, footer }) => {
  return (
    <div className="overflow-x-auto">
      <table className="table-auto w-full border dark:text-dark-light border-gray-200 dark:border-dark">
        <thead>
          <tr className="bg-gray-100">
            {headers.map((header, index) => (
              <th
                key={index}
                className="px-4 py-2 text-left dark:text-dark-light text-gray-600 font-semibold border dark:border-dark border-gray-200"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, rowIndex) => (
            <tr key={rowIndex} className="even:bg-gray-50 even:dark:bg-dark">
              {Object.values(row).map((cell, cellIndex) => (
                <td
                  key={cellIndex}
                  className="px-4 py-2 border border-gray-200 dark:border-dark dark:text-dark-light text-gray-700"
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
        {/* {footer && (
          <tfoot>
            <tr>
              {footer.map((footerItem, index) => (
                <td
                  key={index}
                  colSpan={footerItem.colSpan || 1}
                  className="px-4 py-2 text-gray-900 font-semibold border border-gray-200"
                >
                  {footerItem.value}
                </td>
              ))}
            </tr>
          </tfoot>
        )} */}
      </table>
    </div>
  );
};

export default DynamicTable;
