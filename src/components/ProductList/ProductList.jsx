import styles from './ProductList.module.css';
import Header from '../Header/Header';
import ProductItem from '../ProductItem/ProductItem';
import { useCart } from '../../context/CartContext';

const ProductList = ({ shopName }) => {
    const { items, addToBag, increaseQuantity, decreaseQuantity } = useCart();

    return (
        <section className={styles.container}>
            <Header shopName={shopName} />
            { items.map(item => (
                <ProductItem
                    key={item.id}
                    item={item}
                    onAddToBag={addToBag}
                    onIncrease={increaseQuantity}
                    onDecrease={decreaseQuantity}
                />
            )) }
        </section>
    );
};

export default ProductList;
