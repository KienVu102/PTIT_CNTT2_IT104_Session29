import axios from "axios";
import React, { useState } from "react";

interface StudentInput {
  student_name: string;
  email: string;
  address: string;
}

export default function CreateStudent() {
  const [student, setStudent] = useState<StudentInput>({
    student_name: "",
    email: "",
    address: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setStudent((prevStudent) => ({
      ...prevStudent,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!student.student_name || !student.email || !student.address) {
      alert("Vui lòng nhập đầy đủ thông tin.");
      return;
    }

    axios
      .post("http://localhost:3000/student", student)
      .then((res) => {
        alert("Thêm học sinh thành công");
        console.log(res.data);
        setStudent({ student_name: "", email: "", address: "" });
      })
      .catch((err) => {
        console.error("Lỗi khi thêm sinh viên:", err);
        alert("Thêm sinh viên thất bại. Vui lòng thử lại.");
      });
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "10px",
        maxWidth: "300px",
        margin: "20px 0",
      }}
    >
      <input
        type="text"
        name="student_name"
        placeholder="Name"
        value={student.student_name}
        onChange={handleChange}
      />
      <input
        type="email"
        name="email"
        placeholder="Email"
        value={student.email}
        onChange={handleChange}
      />
      <input
        type="text"
        name="address"
        placeholder="Address"
        value={student.address}
        onChange={handleChange}
      />
      <button type="submit">Thêm học sinh</button>
    </form>
  );
}
