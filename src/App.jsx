import ProductList from "./components/ProductList";
import Header from "./components/Header";

const App = () => {
  return (
    <div className="min-h-screen p-6 bg-gray-200">
      <Header></Header>
      <h1 className="font-bold text-3xl mb-6">🛒Product Catalog</h1>
      <ProductList></ProductList>
    </div>
  );
};

export default App;
