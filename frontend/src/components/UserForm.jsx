import { useState } from "react";

const UserForm = ({ formData, setFormData, onSubmit }) => {
  const [errors, setErrors] = useState({});

  const validate = () => {
    let temp = {};
    if(!formData.id) temp.id = "ID is required";
    if (!formData.name) temp.name = "Name is required";
    if (!formData.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/))
      temp.email = "Valid email required";
    if (!formData.gender) temp.gender = "Gender is required";
    if (!formData.phone.match(/^[0-9]{10}$/))
      temp.phone = "Phone must be 10 digits";
    if (!formData.age || formData.age < 1)
      temp.age = "Valid age required";

    setErrors(temp);
    return Object.keys(temp).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) onSubmit();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 shadow-md rounded space-y-4"
    >
      <div>
        <input
          type="number"
          placeholder="id"
          className="w-full border p-2 rounded"
          value={formData.id}
          onChange={(e) =>
            setFormData({ ...formData, id: e.target.value })
          }
        />
        {errors.id && <p className="text-red-500">{errors.id}</p>}
      </div>

      <div>
        <input
          type="text"
          placeholder="FullName"
          className="w-full border p-2 rounded"
          value={formData.name}
          onChange={(e) =>
            setFormData({ ...formData, name: e.target.value })
          }
        />
        {errors.name && <p className="text-red-500">{errors.name}</p>}
      </div>

      <div>
        <input
          type="email"
          placeholder="Email"
          className="w-full border p-2 rounded"
          value={formData.email}
          onChange={(e) =>
            setFormData({ ...formData, email: e.target.value })
          }
        />
        {errors.email && <p className="text-red-500">{errors.email}</p>}
      </div>
       <div>
        <input
          type="text"
          placeholder="Gender"
          className="w-full border p-2 rounded"
          value={formData.gender}
          onChange={(e) =>
            setFormData({ ...formData, gender: e.target.value })
          }
        />
        {errors.gender && <p className="text-red-500">{errors.gender}</p>}
      </div>
      <div>
        <input
          type="text"
          placeholder="Phone"
          className="w-full border p-2 rounded"
          value={formData.phone}
          onChange={(e) =>
            setFormData({ ...formData, phone: e.target.value })
          }
        />
        {errors.phone && <p className="text-red-500">{errors.phone}</p>}
      </div>

      <div>
        <input
          type="number"
          placeholder="Age"
          className="w-full border p-2 rounded"
          value={formData.age}
          onChange={(e) =>
            setFormData({ ...formData, age: e.target.value })
          }
        />
        {errors.age && <p className="text-red-500">{errors.age}</p>}
      </div>

      <button className="bg-blue-600 text-white px-4 py-2 rounded w-full">
        Submit
      </button>
    </form>
  );
};

export default UserForm;
