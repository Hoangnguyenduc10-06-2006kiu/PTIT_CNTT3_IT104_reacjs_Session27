import { useParams } from "react-router-dom";
import { products } from "../bai2/Product";

function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const product = products.find((p) => p.id === Number(id));

  if (!product) {
    return <h2>Sản phẩm không tồn tại</h2>;
  }

  return (
    <div>
      <h2>Chi tiết sản phẩm</h2>
      <p><strong>Tên:</strong> {product.name}</p>
      <p><strong>Giá:</strong> {product.price.toLocaleString()} đ</p>
      <p><strong>Mô tả:</strong> {product.description}</p>
    </div>
  );
}

export default ProductDetail;
