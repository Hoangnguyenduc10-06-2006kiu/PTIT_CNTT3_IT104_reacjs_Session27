import { Link } from "react-router-dom";
import { products } from "../bai2/Product";

function ProductList() {
  return (
    <div>
      <h2>Danh sách sản phẩm</h2>
      <ul>
        {products.map((p) => (
          <li key={p.id} style={{ marginBottom: "10px" }}>
            <h3>{p.name}</h3>
            <p>Giá: {p.price.toLocaleString()} đ</p>
            <p>{p.description}</p>
            <Link to={`/products/${p.id}`}>Xem chi tiết</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ProductList;
