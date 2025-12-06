import { Link } from 'react-router-dom';
import { useCart } from "../CartContext";
import useWebInfo from "../data/useWebInfo";

function BottomNavbar() {

    const { cartCount } = useCart();

    const { webInfo } = useWebInfo();

    const goToWhatsApp = (phone) => {
        window.location.href = `https://api.whatsapp.com/send?phone=${phone}&text=I%20want%20to%20know%20about%20your%20products?`;
    };

    // Get logged-in user from localStorage
    const user = JSON.parse(localStorage.getItem('user'));


    /* OPEN CART BUTTON */
    const openCartBar = () => {
        const cart = document.querySelector('.cart');
        cart.style.right = '0';
    }
    /* END */

    
    return ( 
        <>
            <div className="bottom-nav-mobile nav-page" style={{zIndex: 99}}>
                <div className="container">
                    <ul className="pb-3">
                        <li>
                            <Link to="/" className="text-light">
                                <i className="ri-home-4-line"></i>
                                <p>Home</p>
                            </Link>
                        </li>
                        <li>
                            <Link to="/shop" className="text-light">
                                <i className="ri-apps-line"></i>
                                <p>Shop</p>
                            </Link>
                        </li>
                        <li>
                            <a 
                            onClick={() => goToWhatsApp(`${webInfo?.wp_api_num || ""}`)}
                            >
                                <div className="text-light">
                                    <i className="ri-whatsapp-line"></i>
                                    <p>Call</p>
                                </div>
                            </a>
                        </li>
                        <li>
                            <a 
                                className="text-light" 
                                onClick={() => openCartBar()}
                            >
                                <div className="cart-container">
                                    <div className="cart-icon">
                                        <i className="ri-shopping-cart-2-line"></i>
                                    </div>
                                    <div className="cart-counter bottom-cart-counter" style={{background: '#ce4420'}}>{cartCount}</div>
                                </div>
                                <p>Cart</p>
                            </a>
                        </li>
                        <li>
                            <Link 
                             to={user ? "/dashboard" : "/login"}
                             className="text-light"
                            >
                                <i className="ri-user-line"></i>
                                <p>Account</p>
                            </Link>
                        </li>
                    </ul>
                </div>
            </div>
        </>
     );
}

export default BottomNavbar;