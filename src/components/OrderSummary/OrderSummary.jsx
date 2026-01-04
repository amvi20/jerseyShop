import styles from './OrderSummary.module.css';
import { useCart } from '../../context/CartContext';

const OrderSummary = () => {
    const { items } = useCart();
    const itemsInBag = items.filter(item => item.isInBag);
    const total = itemsInBag.reduce((sum, item) => sum + item.price * item.quantity, 0);

    return (
        <section className={styles.summary}>
            <strong className={styles.title}>Order Summary</strong>
            <table className={styles.table}>
                <thead>
                    <tr>
                        <th>Item</th>
                        <th>Total</th>
                    </tr>
                </thead>
                <tbody>
                    {itemsInBag.map(item => (
                        <tr key={item.id}>
                            <td>{item.quantity}x {item.name}</td>
                            <td>$ {(item.price * item.quantity).toFixed(2)}</td>
                        </tr>
                    ))}
                    <tr className={styles.totalRow}>
                        <th>Total</th>
                        <th>$ {total.toFixed(2)}</th>
                    </tr>
                </tbody>
            </table>
        </section>
    );
};

export default OrderSummary;
