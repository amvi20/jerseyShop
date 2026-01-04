import styles from './Header.module.css';

const Header = ({ shopName }) => {
    return (
        <h4 className={styles.title}>{shopName}</h4>
    );
};

export default Header;
