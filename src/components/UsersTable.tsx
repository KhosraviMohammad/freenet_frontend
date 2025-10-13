// @collapse
interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
}

interface UsersTableProps {
  users: User[];
}

export default function UsersTable({ users }: UsersTableProps) {
  return (
    <div className="bg-white rounded-xl shadow-md">
      <div className="w-full overflow-x-auto">
      <table className="w-full min-w-[520px]">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-4 sm:px-6 py-3 sm:py-4 text-right text-xs sm:text-sm font-semibold text-gray-700 whitespace-nowrap">
              نام
            </th>
            <th className="px-4 sm:px-6 py-3 sm:py-4 text-right text-xs sm:text-sm font-semibold text-gray-700 whitespace-nowrap">
              نام خانوادگی
            </th>
            <th className="px-4 sm:px-6 py-3 sm:py-4 text-right text-xs sm:text-sm font-semibold text-gray-700 whitespace-nowrap">
              ایمیل
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {users.length === 0 ? (
            <tr>
              <td colSpan={3} className="px-4 sm:px-6 py-8 sm:py-12 text-center text-gray-500">
                هنوز کاربری اضافه نشده است
              </td>
            </tr>
          ) : (
            users.map((user) => (
              <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-4 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm text-gray-800 whitespace-nowrap">
                  {user.firstName}
                </td>
                <td className="px-4 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm text-gray-800 whitespace-nowrap">
                  {user.lastName}
                </td>
                <td className="px-4 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm text-gray-600">
                  <span className="block max-w-[240px] sm:max-w-none truncate sm:truncate-none">{user.email}</span>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
      </div>
    </div>
  );
}
