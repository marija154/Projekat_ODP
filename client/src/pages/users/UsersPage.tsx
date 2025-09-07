import { useEffect, useState } from 'react';
import type {IUserService}  from '../../api_services/users/IUsersAPIService';
import { userService } from '../../api_services/users/UsersAPIService';
import type { UserDto } from '../../api_services/types/UserDto';
import { AiFillEdit, AiFillDelete } from 'react-icons/ai';
import { useAuth } from '../../contexts/auth/AuthContext';


  export const UsersPage = () => {
  const { user: currentUser } = useAuth();
  const [users, setUsers] = useState<UserDto[]>([]);
  const service: IUserService = userService;

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      const data = await service.list();
      setUsers(data);
    } catch (err) {
      console.error('Failed to load users', err);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this user?')) return;
    try {
      await service.delete(id);
      setUsers(users.filter(u => u.id !== id));
    } catch (err) {
      console.error('Failed to delete user', err);
    }
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">Users Management</h1>
      <table className="min-w-full bg-white shadow-md rounded-lg overflow-hidden">
        <thead className="bg-gray-200">
          <tr>
            <th className="py-3 px-4 text-left">ID</th>
            <th className="py-3 px-4 text-left">Username</th>
            <th className="py-3 px-4 text-left">Role</th>
            <th className="py-3 px-4 text-center">Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map(u => (
            <tr key={u.id} className="border-b hover:bg-gray-50">
              <td className="py-2 px-4">{u.id}</td>
              <td className="py-2 px-4">{u.username}</td>
              <td className="py-2 px-4">{u.role}</td>
              <td className="py-2 px-4 flex justify-center gap-4">
                <button
                  className="text-blue-500 hover:text-blue-700"
                  onClick={() => alert(`Edit user ${u.username}`)}
                >
                  <AiFillEdit size={20} />
                </button>
                {currentUser?.uloga === 'ADMIN' && (
                  <button
                    className="text-red-500 hover:text-red-700"
                    onClick={() => handleDelete(u.id)}
                  >
                    <AiFillDelete size={20} />
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};