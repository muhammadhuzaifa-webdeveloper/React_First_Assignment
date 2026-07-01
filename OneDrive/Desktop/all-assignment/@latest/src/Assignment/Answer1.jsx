import { products } from "./Product.jsx";

export default function Answer1() {

    const lowToHigh = [...products].sort((a, b) => a.price - b.price);

      return (
        <div style={{ padding: "20px", fontFamily: "Arial" }}>
          <h1> Sort by Price (Low → High)</h1>
         
          <ul>
        {lowToHigh.map((item) => (
          <li key={item.id}>
            {item.title} - Rs. {item.price}
          </li>
        ))}
      </ul>

        </div>
      );
    }