import { products } from "./Product.jsx";

export default function Answer5() {
    const averagePrice =
        products.reduce((sum, item) => sum + item.price, 0) / products.length;

    const averageLabel = products.map((item) => ({
        ...item,
        label: item.price >= averagePrice ? "Above Average" : "Below Average",
    }));

    return (
        <div style={{ padding: "20px", fontFamily: "Arial" }}>
            <h2>6. Above Average / Below Average</h2>
            <ul>
                {averageLabel.map((item) => (
                    <li key={item.id}>
                        {item.title} - Rs. {item.price} ({item.label})
                    </li>
                ))}
            </ul>

        </div>
    );
}