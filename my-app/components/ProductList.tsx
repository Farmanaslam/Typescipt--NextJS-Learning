"use client";

import Link from "next/link";
import React, { useEffect } from "react";
import Image from "next/image";
import axios from "axios";

interface Product {
  _id: string;
  image: string;
  name: string;
  price: number;
}

const ProductList = () => {
  const [products, setProducts] = React.useState<Product[]>([]);

  /*useEffect(() => {
    axios
      .get("/api/fetch-products")
      .then((res) => setProducts(res.data.products))
      .catch((err) => console.log(err));
  }, []);*/
  return (
    <div
      id="product"
      className="px-4 md:px-12 py-5 md:py-10 flex justify-center items-center"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {products.map((product: Product) => (
          <Link href={`/product/${product._id}`} key={product._id}>
            <Image
              src={product.image || "/dummy-img.jpg"}
              alt={product.name || "img"}
              width={500}
              height={500}
              className="max-w-68 h-72 object-cover object-center rounded-lg"
            />
            <div className="mt-4">
              <h2 className="font-semibold text-lg">{product.name}</h2>
              <p className="font-medium text-sm mt-1">{product.price}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default ProductList;
