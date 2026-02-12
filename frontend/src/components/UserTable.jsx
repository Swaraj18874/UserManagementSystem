import { Link } from "react-router-dom";

const UserTable = ({ users, onDelete }) => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full bg-white shadow-md rounded">
        <thead className="bg-blue-600 text-white">
          <tr>
            <th className="p-1">ID</th>
            <th className="p-1">Name</th>
            <th className="p-1">Email</th>
            <th className="p-1">Phone</th>
            <th className="p-1">Age</th>
            <th className="p-1">Gender</th>
            <th className="p-1">Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user._id} className="text-center border-b">
              <td className="p-1">{user.id}</td>
              <td className="p-1">{user.name}</td>
              <td className="p-1">{user.email}</td>
              <td className="p-1">{user.phone}</td>
              <td className="p-1">{user.age}</td>
              <td className="p-1">{user.gender}</td>
              <td className="p-1 space-x-2">
                <Link
                  to={`/view/${user._id}`}
                  className="bg-green-500 text-white px-2 py-1 rounded"
                >
                  View
                </Link>
                <Link
                  to={`/edit/${user._id}`}
                  className="bg-yellow-500 text-white px-2 py-1 rounded"
                >
                  Edit
                </Link>
                <button
                  onClick={() => onDelete(user._id)}
                  className="bg-red-500 text-white px-2 py-1 rounded"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UserTable;
