import axios from "axios";
import { useEffect, useState } from "react";

interface Student {
  id: number;
  student_name: string;
  email: string;
  address: string;
}

export default function ListStudent() {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    axios
      .get("http://localhost:3000/student")
      .then((res) => {
        setStudents(res.data);
      })
      .catch((err) => {
        console.error("Lỗi khi tải danh sách sinh viên:", err);
        setError("Không thể tải danh sách sinh viên.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Đang tải danh sách sinh viên...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div>
      <h2>Danh sách học sinh</h2>
      <div>
        {students.map((student) => (
          <div key={student.id}>
            ID: {student.id} - Name: {student.student_name} - Email:{" "}
            {student.email} - Address: {student.address}
          </div>
        ))}
      </div>
    </div>
  );
}
