import { createContext, useContext, useState } from 'react';
import products from '../data/products';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [items, setItems] = useState(products);

    const addToBag = (id) => {
        setItems(items.map(item =>
            item.id === id
                ? item.isInBag
                    ? { ...item, isInBag: false, active: false, quantity: 1 } // Remove from bag
                    : { ...item, isInBag: true, active: true } // Add to bag
                : item
        ));
    };

    const increaseQuantity = (id) => {
        setItems(items.map(item =>
            item.id === id ? { ...item, quantity: item.quantity + 1 } : item
        ));
    };

    const decreaseQuantity = (id) => {
        setItems(items.map(item =>
            item.id === id && item.quantity > 1 ? { ...item, quantity: item.quantity - 1 } : item
        ));
    };

    return (
        <CartContext.Provider value={{
            items,
            addToBag,
            increaseQuantity,
            decreaseQuantity
        }}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
};
