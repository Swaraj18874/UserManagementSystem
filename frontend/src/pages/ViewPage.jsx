import { useEffect, useState } from "react";
import { getUser } from "../api/userApi";
import { useParams, Link } from "react-router-dom";

const ViewPage = () => {
  const { id } = useParams();
  const [user, setUser] = useState({});

  useEffect(() => {
    getUser(id).then(({ data }) => setUser(data));
  }, [id]);

  return (
    <div className="p-6 max-w-md mx-auto bg-white shadow rounded">
      <h2 className="text-xl font-bold mb-4">User Details</h2>
      <p><strong>id:</strong> {user.id}</p>
      <p><strong>FullName:</strong> {user.name}</p>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Phone:</strong> {user.phone}</p>
      <p><strong>Age:</strong> {user.age}</p>
      <p><strong>Gender:</strong> {user.gender}</p>

      <Link
        to="/"
        className="mt-4 inline-block bg-blue-600 text-white px-4 py-2 rounded"
      >
        Back
      </Link>
    </div>
  );
};

export default ViewPage;
