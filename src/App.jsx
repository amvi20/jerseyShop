import ProductList from './components/ProductList/ProductList';
import OrderSummary from './components/OrderSummary/OrderSummary';


function App() {

    const shopName = "Jersey Shop Made with React JS";

    return (
        <>
            <ProductList shopName={shopName} />

            <OrderSummary />

        </>
    );
}

export default App
