import { useState } from "react";

function Products({ addToCart }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const products = [
    {
      id: 1,
      name: "Floral Summer Dress",
      price: 999,
      category: "Dress",
      rating: "4.8",
      image: "/dress1.jpg",
    },
    {
      id: 2,
      name: "Elegant Evening Dress",
      price: 1499,
      category: "Dress",
      rating: "4.9",
      image: "/dress2.jpg",
    },
    {
      id: 3,
      name: "Casual Cotton Top",
      price: 699,
      category: "Top",
      rating: "4.7",
      image: "/dress3.jpg",
    },
    {
      id: 4,
      name: "Office Blazer",
      price: 1899,
      category: "Jacket",
      rating: "4.8",
      image: "/dress4.jpg",
    },
    {
      id: 5,
      name: "Party Wear Gown",
      price: 2499,
      category: "Party Wear",
      rating: "5.0",
      image: "/dress5.jpg",
    },
    {
      id: 6,
      name: "Classic Kurti",
      price: 899,
      category: "Kurti",
      rating: "4.6",
      image: "/dress6.jpg",
    },
    {
      id: 7,
      name: "Denim Jacket",
      price: 1299,
      category: "Jacket",
      rating: "4.8",
      image: "/dress7.jpg",
    },
    {
      id: 8,
      name: "Winter Coat",
      price: 2199,
      category: "Jacket",
      rating: "4.9",
      image: "/dress8.jpg",
    },
    {
      id: 9,
      name: "Black Maxi Dress",
      price: 1799,
      category: "Dress",
      rating: "4.8",
      image: "/dress9.jpg",
    },
    {
      id: 10,
      name: "Fashion Hoodie",
      price: 1199,
      category: "Top",
      rating: "4.7",
      image: "/dress10.jpg",
    },
    {
      id: 11,
      name: "Premium Skirt",
      price: 999,
      category: "Dress",
      rating: "4.8",
      image: "/dress11.jpg",
    },
    {
      id: 12,
      name: "Designer Top",
      price: 799,
      category: "Top",
      rating: "4.7",
      image: "/dress12.jpg",
    },
  ];

  const filteredProducts = products.filter(
    (product) =>
      product.name.toLowerCase().includes(search.toLowerCase()) &&
      (category === "All" || product.category === category)
  );

  return (
    <section id="products" className="products"  >
      <h2>New Collection</h2>

      <div className="category-buttons">
        <button onClick={() => setCategory("All")}>All</button>
        <button onClick={() => setCategory("Dress")}>Dress</button>
        <button onClick={() => setCategory("Top")}>Top</button>
        <button onClick={() => setCategory("Jacket")}>Jacket</button>
        <button onClick={() => setCategory("Kurti")}>Kurti</button>
      </div>

      <div className="search-box">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="product-grid">
        {filteredProducts.map((product) => (
          <div className="product-card" key={product.id}>
            <img
              src={product.image}
              alt={product.name}
            />

            <div className="product-info">
              <h3>{product.name}</h3>

              <p className="rating">
                ⭐⭐⭐⭐⭐ {product.rating}
              </p>

              <p className="price">
                ₹{product.price}
              </p>

              <button
                className="btn-primary"
                onClick={() => addToCart(product)}
              >
                Add To Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Products;