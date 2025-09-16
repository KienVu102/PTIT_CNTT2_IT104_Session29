import axios from "axios";
import { useCallback, useEffect, useState } from "react";
import "../assets/StudentManager.css";

interface Student {
  id: number;
  student_name: string;
  email: string;
  address: string;
  phone: string;
}

const API_URL = "http://localhost:3000/student";

export default function StudentManager() {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchStudents = useCallback(() => {
    setLoading(true);
    setError(null);
    axios
      .get(API_URL)
      .then((res) => {
        setStudents(res.data);
      })
      .catch((err) => {
        console.error("Lỗi khi tải danh sách sinh viên:", err);
        setError("Không thể tải dữ liệu từ server. Vui lòng kiểm tra lại!");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    fetchStudents();
  }, [fetchStudents]);

  const handleDelete = async (id: number) => {
    if (window.confirm("Bạn có chắc chắn muốn xóa sinh viên này không?")) {
      try {
        await axios.delete(`${API_URL}/${id}`);
        fetchStudents();
      } catch (err) {
        console.error("Lỗi khi xóa sinh viên:", err);
        alert("Xóa sinh viên thất bại. Vui lòng thử lại.");
      }
    }
  };

  if (loading) {
    return <div className="container">Đang tải dữ liệu...</div>;
  }

  if (error) {
    return (
      <div className="container" style={{ color: "red" }}>
        {error}
      </div>
    );
  }

  return (
    <div className="container">
      <div className="header">
        <h2>
          Quản lý <span>sinh viên</span>
        </h2>
        <button className="btn-add">
          <i className="fa fa-plus"></i> Thêm mới sinh viên
        </button>
      </div>

      <table>
        <thead>
          <tr>
            <th>
              <input type="checkbox" />
            </th>
            <th>Tên sinh viên</th>
            <th>Email</th>
            <th>Địa chỉ</th>
            <th>Số điện thoại</th>
            <th>Lựa chọn</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student: Student) => (
            <tr key={student.id}>
              <td>
                <input type="checkbox" />
              </td>
              <td>{student.student_name}</td>
              <td>{student.email}</td>
              <td>{student.address}</td>
              <td>{student.phone}</td>
              <td className="action">
                <button className="btn-action">
                  <i className="fa fa-pen"></i> Sửa
                </button>
                <button
                  className="btn-action btn-delete"
                  onClick={() => handleDelete(student.id)}
                >
                  <i className="fa fa-trash"></i> Xóa
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="footer">
        <div>
          Hiển thị <b>{students.length}/10</b> bản ghi
        </div>
        <ul className="pagination">
          <li>
            <a href="#">Trước</a>
          </li>
          <li>
            <a href="#">1</a>
          </li>
          <li>
            <a href="#">2</a>
          </li>
          <li>
            <a href="#" className="active">
              3
            </a>
          </li>
          <li>
            <a href="#">4</a>
          </li>
          <li>
            <a href="#">5</a>
          </li>
          <li>
            <a href="#">Sau</a>
          </li>
        </ul>
      </div>
    </div>
  );
}
