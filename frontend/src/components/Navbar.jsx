import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-blue-600 p-4 text-white flex justify-between">
      <h1 className="text-xl font-bold">User Management</h1>
      <Link to="/add" className="bg-white text-blue-600 px-4 py-1 rounded">
        Add User
      </Link>
    </nav>
  );
};

export default Navbar;
