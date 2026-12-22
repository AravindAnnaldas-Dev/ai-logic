"use client";

import { Product } from "@/types/Types";
import { useMemo, useState } from "react";

const Products = () => {
  const [productName, setProductName] = useState("");
  const [productPrice, setproductPrice] = useState("");
  const [product, setProducts] = useState<Product[] | []>([]);

  const [inputValue, setInputValue] = useState("");

  const handleAddToCart = (name: string, price: string) => {
    if (!productName.trim() && !productPrice.trim()) return;

    setProducts((prev) => [...prev, { id: crypto.randomUUID(), name, price }]);

    setProductName("");
    setproductPrice("");
  };

  const query = inputValue.trim().toLowerCase();

  const filteredProducts = product.filter((prod) => {
    const nameSearch = prod.name.toLowerCase().includes(query);
    const priceSearch = prod.price.toLowerCase().includes(query);

    return nameSearch || priceSearch;
  });

  const totalAmount = useMemo(() => {
    return product.reduce((acc, item) => acc + Number(item.price), 0);
  }, [product]);

  return (
    <div className="flex flex-col gap-2">
      <div className="w-full max-w-100 flex flex-col gap-2">
        <label htmlFor="product_name">Product Name:</label>
        <input
          type="text"
          name="product_name"
          id="product_name"
          className="w-full p-2 rounded-lg border border-black"
          value={productName}
          onChange={(e) => setProductName(e.target.value)}
        />

        <label htmlFor="product_price">Product Price:</label>
        <input
          type="number"
          name="product_price"
          id="product_price"
          className="w-full p-2 rounded-lg border border-black"
          value={productPrice}
          onChange={(e) => setproductPrice(e.target.value)}
        />

        <button
          className="w-fit px-4 py-2 rounded-lg border border-black cursor-pointer"
          onClick={() => handleAddToCart(productName, productPrice)}
        >
          Add to Cart
        </button>
      </div>

      {product.length > 0 && (
        <div>
          <p>Filter product:</p>
          <input
            type="search"
            className="w-full max-w-100 p-2 rounded-lg border border-black"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />
        </div>
      )}

      <div>
        {filteredProducts?.map((item, index) => (
          <div key={item.id} className="flex gap-2">
            <p>{index + 1})</p>
            <p>{item.name}</p>
            <p>{item.price}</p>
          </div>
        ))}
      </div>

      <div>Total Products: {product.length}</div>
      <div>Total Amount: {totalAmount}</div>
    </div>
  );
};

export default Products;
