import { useContext } from "react";
import ProductCard from "./ProductCard";
import { ProductContext } from "../context/ProductContext";

const ProductList = () => {
  const { products, loading, error } = useContext(ProductContext);
  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;  
  return (
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product}></ProductCard>
        ))}
      </div>
    );
}
 
export default ProductList;