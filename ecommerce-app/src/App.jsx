import { useState } from 'react';
import ProductList from './components/ProductList';

function App() {
  const [products] = useState([
    { id: 1, name: "Headphones", price: "$99", description: "Great sound.", category: "Electronics", image: "..." },
    { id: 2, name: "Watch", price: "$149", description: "Smart and stylish.", category: "Accessories", image: "..." },
    { id: 3, name: "Speaker", price: "$49", description: "Portable music.", category: "Electronics", image: "..." }
  ]);

  const [selectedCategory, setSelectedCategory] = useState("All");

  const handleCategoryChange = (e) => {
    setSelectedCategory(e.target.value);
  };

  const filteredProducts = selectedCategory === "All"
    ? products
    : products.filter(product => product.category === selectedCategory);

  return (
    <div className="app-container">
      <h1>🛍️ Product Store</h1>

      <select onChange={handleCategoryChange} value={selectedCategory}>
        <option value="All">All</option>
        <option value="Electronics">Electronics</option>
        <option value="Accessories">Accessories</option>
      </select>

      <ProductList products={filteredProducts} />
    </div>
  );
}

export default App;
