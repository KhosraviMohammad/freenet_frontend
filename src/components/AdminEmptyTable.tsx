interface AdminEmptyTableProps {
  headers: string[];
}

export default function AdminEmptyTable({ headers }: AdminEmptyTableProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm overflow-hidden">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            {headers.map((header) => (
              <th
                key={header}
                scope="col"
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          <tr>
            <td colSpan={headers.length} className="px-6 py-8 text-center text-gray-500">
              داده‌ای برای نمایش وجود ندارد
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}


