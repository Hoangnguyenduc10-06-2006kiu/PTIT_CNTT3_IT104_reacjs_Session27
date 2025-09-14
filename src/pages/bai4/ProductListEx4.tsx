import { useSearchParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { products } from "../bai4/Products";

function ProductList() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [keyword, setKeyword] = useState("");

  useEffect(() => {
    const search = searchParams.get("search") || "";
    setKeyword(search);
  }, [searchParams]);

  const handleSearch = () => {
    if (keyword.trim()) {
      setSearchParams({ search: keyword });
    } else {
      setSearchParams({});
    }
  };

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(keyword.toLowerCase())
  );

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Danh sách sản phẩm</h1>
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          placeholder="Nhập từ khóa..."
          className="border px-3  rounded w-64"
        />
        <button
          onClick={handleSearch}
          className="bg-blue-500 text-white px-4  rounded"
        >
          Search
        </button>
      </div>

      <ul className="space-y-2">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((p) => (
            <li key={p.id} className="border p-2 rounded">
              {p.name}
            </li>
          ))
        ) : (
          <li className="text-red-500">Không tìm thấy sản phẩm nào!</li>
        )}
      </ul>
    </div>
  );
}

export default ProductList;
