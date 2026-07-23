import { Button, Input } from "@material-tailwind/react";
import axios from "axios";
import React, { useState } from "react";

const ApplyForPosition = ({ setActiveStep }) => {
  const [form, setForm] = useState({
    name: "",
    age: "",
    email: "",
    department: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const isValid =
    form.name.trim() &&
    form.age.trim() &&
    form.email.trim() &&
    form.department.trim();

  const submitHandler = async () => {
    if (!isValid) {
      setError("All fields are required.");
      return;
    }
    setError("");
    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      const connectionId = localStorage.getItem("conId");
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_ISSUER_API}/agent/issue-credential`,
        {
          connectionId,
          name: form.name,
          age: form.age,
          email: form.email,
          department: form.department,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      console.log(response);
      setActiveStep(2);
    } catch (err) {
      console.error("Error issuing credential:", err.message);
      setError("Failed to issue credential. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-md py-12">
      <h2 className="text-xl font-semibold mb-6 text-center">
        Student ID Credential Application
      </h2>
      <div className="flex flex-col gap-4">
        <Input
          label="Full Name"
          name="name"
          value={form.name}
          onChange={handleChange}
        />
        <Input
          label="Age"
          name="age"
          value={form.age}
          onChange={handleChange}
        />
        <Input
          label="Email"
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
        />
        <Input
          label="Department"
          name="department"
          value={form.department}
          onChange={handleChange}
        />
        {error && <p className="text-red-600 text-sm">{error}</p>}
        <Button onClick={submitHandler} disabled={loading}>
          {loading ? "Issuing..." : "Apply for Credential"}
        </Button>
      </div>
    </div>
  );
};

export default ApplyForPosition;