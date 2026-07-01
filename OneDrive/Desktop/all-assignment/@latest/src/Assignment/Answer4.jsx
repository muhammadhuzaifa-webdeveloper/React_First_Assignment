import { products } from "./Product.jsx";

export default function Answer4() {
 // 4. Title starts with A or a
  const startsWithA = products.filter((item) =>
    item.title.toLowerCase().startsWith("a")
  );

    return (
        <div style={{ padding: "20px", fontFamily: "Arial" }}>
       <h2>4. Products Starting with A</h2>
      <ul>
        {startsWithA.map((item) => (
          <li key={item.id}>
            {item.title} - Rs. {item.price}
          </li>
        ))}
      </ul>
   </div>
      );
    }