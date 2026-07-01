import { products } from "./Product.jsx";

export default function Answer5() {
 
  // 5. Top 3 Most Expensive Products
  const top3 = [...products]
    .sort((a, b) => b.price - a.price)
    .slice(0, 3);

    return (
        <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>5. Top 3 Most Expensive Products</h2>
     <ul>
        {top3.map((item) => (
          <li key={item.id}>
            {item.title} - Rs. {item.price}
          </li>
        ))}
      </ul>

   </div>
      );
    }