import { useEffect, useState } from "react";
import { fetchUsers, deleteUser, exportUsers } from "../api/userApi";
import UserTable from "../components/UserTable";
import Pagination from "../components/Pagination";
import { toast } from "react-toastify";

const ListPage = () => {
  const [users, setUsers] = useState([]);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [search, setSearch] = useState("");

  const loadUsers = async () => {
    const { data } = await fetchUsers(page, search);
    setUsers(data.users);
    setTotal(data.total);
  };

  useEffect(() => {
    loadUsers();
  }, [page, search]);

  const handleDelete = async (id) => {
    await deleteUser(id);
    toast.success("User Deleted");
    loadUsers();
  };

  return (
    <div className="p-6">
      <div className="flex justify-between mb-4">
        <input
          type="text"
          placeholder="Search..."
          className="border p-2 rounded"
          onChange={(e) => setSearch(e.target.value)}
        />
        <button
          onClick={exportUsers}
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          Export CSV
        </button>
      </div>

      <UserTable users={users} onDelete={handleDelete} />
      <Pagination total={total} page={page} setPage={setPage} />
    </div>
  );
};

export default ListPage;
