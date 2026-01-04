import styles from './QuantityControl.module.css';

const QuantityControl = ({ item, onIncrease, onDecrease }) => {
    return (
        <div className={styles.quantityArea}>
            <button className={styles.button} disabled={item.quantity <= 1} onClick={(e) => { e.stopPropagation(); onDecrease(item.id); }}>-</button>
            <span className={styles.quantity}>{item.quantity}</span>
            <button className={styles.button} onClick={(e) => { e.stopPropagation(); onIncrease(item.id); }}>+</button>
        </div>
    );
};

export default QuantityControl;
