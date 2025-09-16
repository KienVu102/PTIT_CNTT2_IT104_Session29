import axios from "axios";
import { useEffect, useState } from "react";

interface Student {
  id: number;
  student_name: string;
  email: string;
  address: string;
}

export default function FindStudentById() {
  const [student, setStudent] = useState<Student | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const studentId = 4;
    axios
      .get(`http://localhost:3000/student/${studentId}`)
      .then((res) => {
        setStudent(res.data);
      })
      .catch((err) => {
        console.error("Lỗi khi lấy dữ liệu sinh viên:", err);
        setError(`Không tìm thấy sinh viên với ID ${studentId}.`);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <div>
      <h2>Thông tin học sinh</h2>
      {loading && <p>Đang tải thông tin sinh viên...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}
      {student && (
        <div>
          ID: {student.id} - Name: {student.student_name} - Email:{" "}
          {student.email} - Address: {student.address}
        </div>
      )}
    </div>
  );
}
