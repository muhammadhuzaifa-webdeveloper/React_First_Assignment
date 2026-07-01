import { products } from "./Product.jsx";

export default function Answer3() {
// 3. Increase Price by 10%
  const increasePrice = products.map((item) => ({
    ...item,
    price: Math.round(item.price * 1.1),
  }));
      return (
        <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>3. Price Increased by 10%</h2>
      <ul>
        {increasePrice.map((item) => (
          <li key={item.id}>
            {item.title} - Rs. {item.price}
          </li>
        ))}
      </ul>


        </div>
      );
    }