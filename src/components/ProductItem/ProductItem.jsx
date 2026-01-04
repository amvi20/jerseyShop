import styles from './ProductItem.module.css';
import QuantityControl from '../QuantityControl/QuantityControl';
import { useCart } from '../../context/CartContext';

const ProductItem = ({ item }) => {
    const { addToBag, increaseQuantity, decreaseQuantity } = useCart();

    return (
        <div className={`${styles.product} ${item.active ? styles.selected : ''}`} onClick={() => addToBag(item.id)}>
            <div className={styles.photo}>
                <img src={"./img/" + item.photo} />
            </div>
            <div className={styles.description}>
                <span>{item.name}</span>
                <span className={styles.price}>$ {item.price}</span>
                { item.isInBag && <QuantityControl item={item} onIncrease={increaseQuantity} onDecrease={decreaseQuantity} /> }
            </div>
        </div>
    );
};

export default ProductItem;
