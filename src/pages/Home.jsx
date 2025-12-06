import { useState } from "react";
import { Link } from 'react-router-dom';
import Skeleton from '@mui/material/Skeleton';

import Header from '../components/Header';
import Footer from '../components/Footer';

// Info Icon Image
import INFO1 from '../assets/img/f-icon1.png'
import INFO2 from '../assets/img/f-icon2.png'
import INFO3 from '../assets/img/f-icon3.png'
import INFO4 from '../assets/img/f-icon4.png'

// Sliders Data
import useSliders from '../data/useSliders';

// Banners Data
import useBanners from '../data/useBanners';

// Categories Data
import useCategories from "../data/useCategories";

// Products Data
import useProducts from '../data/useProducts';
import ProductCard from '../components/ProductCard'


function Home() {

    const { products, loading: isProductsLoading } = useProducts();
    const { categories, loading: isCategoriesLoading } = useCategories();

    const { banners, loading: isBannersLoading } = useBanners();
    const { sliders, loading: isSliderLoading } = useSliders();


    // State to control how many products are shown
    const [visibleCount, setVisibleCount] = useState(10);

    // Handle load more
    const handleLoadMore = () => {
        setVisibleCount(prev => prev + 10);
    };

    return (
        <>
            <Header />

            {/**************************************************/}
            {/* START MAIN AREA */}
            {/**************************************************/}


            {/* Start All Products */}
            <section className="new-arrival py-3 py-md-5 bg-gray1">
                <div className="container">
                    <div className="grid-container-2x">
                        <div className="title-align-left">
                            <h1>All Products</h1>
                            <p>Explore all the products</p>
                        </div>
                        <div className="btn-align-end">
                            <Link to="/shop">
                                <button className="btn btn-dark btn-see-all">
                                    See All <i className="ri-arrow-right-line"></i>
                                </button>
                            </Link>
                        </div>
                    </div>
                    <br /><br />

                    <div className="grid-container new-arrival-products">
                        {/* Skeleton Loader */}
                        {isProductsLoading ? (
                            Array.from({ length: 10 }).map((_, idx) => (
                                <div key={idx} style={{ padding: 8 }}>
                                    <Skeleton
                                        variant="rectangular"
                                        width="100%"
                                        height={220}
                                        sx={{ borderRadius: 2, bgcolor: "grey.300" }}
                                        animation="wave"
                                    />
                                    <Skeleton
                                        variant="text"
                                        width="80%"
                                        sx={{ margin: "12px 0", bgcolor: "grey.200" }}
                                        animation="wave"
                                    />
                                    <Skeleton
                                        variant="text"
                                        width="60%"
                                        sx={{ margin: "8px 0", bgcolor: "grey.200" }}
                                        animation="wave"
                                    />
                                </div>
                            ))
                        ) : (
                            products.slice(0, visibleCount).map((product, index) => (
                                <ProductCard key={index} product={product} />
                            ))
                        )}
                    </div>

                    {/* Load More Button */}
                    {!isProductsLoading && visibleCount < products.length && (
                        <div className="text-center mt-4">
                            <button
                                className="btn btn-outline-dark py-3 px-5"
                                onClick={handleLoadMore}
                            >
                                Load More
                            </button>
                        </div>
                    )}
                </div>
            </section>
            {/* End All Products */}

            {/* Start Info Area */}
            <div className="info-area d-none d-md-block">
                <div className="container">

                    <div className="row features-inner py-3 py-md-5" style={{ background: '#fff', padding: '40px 0' }}>
                        {/* <!-- single features --> */}
                        <div className="col-md-3">
                            <div className="single-features text-center" style={{ borderRight: '1px solid #eeeeee' }}>
                                <div className="f-icon" style={{ marginBottom: '20px' }}>
                                    <img src={INFO1} alt="" />
                                </div>
                                <h6>Fast Delivery</h6>
                                <p>Fast Shipping on all order</p>
                            </div>
                        </div>
                        {/* <!-- single features --> */}
                        <div className="col-md-3">
                            <div className="single-features text-center" style={{ borderRight: '1px solid #eeeeee' }}>
                                <div className="f-icon" style={{ marginBottom: '20px' }}>
                                    <img src={INFO2} alt="" />
                                </div>
                                <h6>Return Policy</h6>
                                <p>Easy return facility for any problem</p>
                            </div>
                        </div>
                        {/* <!-- single features --> */}
                        <div className="col-md-3">
                            <div className="single-features text-center" style={{ borderRight: '1px solid #eeeeee' }}>
                                <div className="f-icon" style={{ marginBottom: '20px' }}>
                                    <img src={INFO3} alt="" />
                                </div>
                                <h6>24/7 Support</h6>
                                <p>24 hours live support at your service</p>
                            </div>
                        </div>
                        {/* <!-- single features --> */}
                        <div className="col-md-3">
                            <div className="single-features text-center">
                                <div className="f-icon" style={{ marginBottom: '20px' }}>
                                    <img src={INFO4} alt="" />
                                </div>
                                <h6>Secure Payment</h6>
                                <p>We accept all the payment method</p>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
            {/* End Info Area */}

            {/**************************************************/}
            {/* END MAIN AREA */}
            {/**************************************************/}

            <Footer />
        </>
    );
}

export default Home;