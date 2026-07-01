import { products } from "./Product.jsx";

export default function Answer2() {

 // 2. Price > 45000 and High to Low
  const greater = [...products]
    .filter((item) => item.price > 45000)
    .sort((a, b) => b.price - a.price);
      return (
        <div style={{ padding: "20px", fontFamily: "Arial" }}>
        <h2>2. Price Greater than 45000 (High to Low)</h2>
      <ul>
        {greater.map((item) => (
          <li key={item.id}>
            {item.title} - Rs. {item.price}
          </li>
        ))}
      </ul>

        </div>
      );
    }