import { useCart } from "../context/CartContext";
const ProductCard = ({product}) => {
    const {addToCart}=useCart();
    return (
      <div
        className="bg-white rounded-lg p-4 shadow-md flex flex-col"
      >
        <img
          src={product.image}
          alt={product.name}
          className="h-30 rounded-lg object-cover mb-4"
        />
        <h3 className="font-bold font-serif">{product.name}</h3>
        <p className="text-gray-700">{product.description}</p>
        <p className="font-bold">${product.price}</p>
        <button className="bg-blue-600 transition hover:bg-blue-900 p-2 my-1 rounded-lg"
        onClick={()=> addToCart(product)}
        >Add To Cart</button>
      </div>
    );
}
 
export default ProductCard;