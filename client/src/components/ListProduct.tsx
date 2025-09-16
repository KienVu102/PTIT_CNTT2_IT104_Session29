import axios from "axios";
import { useEffect, useState } from "react";

interface Product {
  id: number;
  product_name: string;
  price: number;
  quantity: number;
}

export default function ListProduct() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    axios
      .get("http://localhost:3000/product")
      .then((res) => {
        setProducts(res.data);
      })
      .catch((err) => {
        console.error("Lỗi khi tải danh sách sản phẩm:", err);
        setError("Không thể tải danh sách sản phẩm.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Đang tải danh sách sản phẩm...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div>
      <h2>Danh sách sản phẩm</h2>
      <div>
        {products.map((product) => (
          <div key={product.id}>
            ID: {product.id} - Name: {product.product_name} - Price:{" "}
            {product.price} - Quantity: {product.quantity}
          </div>
        ))}
      </div>
    </div>
  );
}
