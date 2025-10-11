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
    <div className="bg-white rounded-xl shadow-md overflow-hidden">
      <table className="w-full">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-4 text-right text-sm font-semibold text-gray-700">
              نام
            </th>
            <th className="px-6 py-4 text-right text-sm font-semibold text-gray-700">
              نام خانوادگی
            </th>
            <th className="px-6 py-4 text-right text-sm font-semibold text-gray-700">
              ایمیل
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {users.length === 0 ? (
            <tr>
              <td colSpan={3} className="px-6 py-12 text-center text-gray-500">
                هنوز کاربری اضافه نشده است
              </td>
            </tr>
          ) : (
            users.map((user) => (
              <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 text-sm text-gray-800">
                  {user.firstName}
                </td>
                <td className="px-6 py-4 text-sm text-gray-800">
                  {user.lastName}
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">
                  {user.email}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
