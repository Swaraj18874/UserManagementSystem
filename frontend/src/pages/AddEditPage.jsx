import { useEffect, useState } from "react";
import { createUser, getUser, updateUser } from "../api/userApi";
import { useNavigate, useParams } from "react-router-dom";
import UserForm from "../components/UserForm";
import { toast } from "react-toastify";

const AddEditPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    id: "",
    name: "",
    email: "",
    phone: "",
    age: "",
    gender: ""
  });

  useEffect(() => {
    if (id) {
      getUser(id).then(({ data }) => setFormData(data));
    }
  }, [id]);

  const handleSubmit = async () => {
    if (id) {
      await updateUser(id, formData);
      toast.success("User Updated");
    } else {
      await createUser(formData);
      toast.success("User Created");
    }
    navigate("/");
  };

  return (
    <div className="p-6 max-w-md mx-auto">
      <UserForm
        formData={formData}
        setFormData={setFormData}
        onSubmit={handleSubmit}
      />
    </div>
  );
};

export default AddEditPage;
