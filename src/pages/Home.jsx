import { useState } from "react";
import { Link } from "react-router-dom";
import Skeleton from "@mui/material/Skeleton";

import Header from "../components/Header";
import Footer from "../components/Footer";

// Info Icon Image
import INFO1 from "../assets/img/f-icon1.png";
import INFO2 from "../assets/img/f-icon2.png";
import INFO3 from "../assets/img/f-icon3.png";
import INFO4 from "../assets/img/f-icon4.png";

// Sliders Data
// import sliders from '../data/sliders';
import useSliders from "../data/useSliders";

// Banners Data
//import banners from '../data/banners';
import useBanners from "../data/useBanners";

// Categories Data
//import categories from '../data/categories';
import useCategories from "../data/useCategories";
import Hero from "../components/Hero";

// Products Data
//import products from '../data/products';
import useProducts from "../data/useProducts";
import ProductCard from "../components/ProductCard";
import BannerOne from "../assets/img/Banner3.jpg";
import BannerTwo from "../assets/img/Banner4.jpg";
import BannerThree from "../assets/img/Banner5.jpg";
import BannerFour from "../assets/img/Banner6.jpg"
import BannerFive from "../assets/img/Banner7.jpg"
import Banner from "../components/Banner";

function Home() {
  const { products, loading: isProductsLoading } = useProducts();
  const { categories, loading: isCategoriesLoading } = useCategories();

  const { banners, loading: isBannersLoading } = useBanners();
  const { sliders, loading: isSliderLoading } = useSliders();

  // State to control how many products are shown
  const [visibleCount, setVisibleCount] = useState(10);

  // Handle load more
  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + 10);
  };

  return (
    <>
      <Header />
      <style>{`
/* Category Section Styles */
.category {
  padding: 60px 0;
  background-color: #f8f9fa;
}

.category h1 {
  text-align: center;
  font-size: 2.5rem;
  margin-bottom: 9px;
  font-weight: 300;
  letter-spacing: 2px;
  text-transform: uppercase;
}

/* Category Grid Container */
.category .row {
  display: flex;
  flex-wrap: wrap;
  margin: 0 auto;
  gap: 0;
}

/* Category Item */
.category-item {
  flex: 1 1 25%;
  position: relative;
  overflow: hidden;
  min-height: 550px;
}

/* Category Image Container */
.category-item > a:first-child {
  display: block;
  width: 100%;
  height: 100%;
  position: absolute;
  top: 0;
  left: 0;
}

/* Category Image with Zoom Effect */
.category-item img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.6s ease;
}

.category-item:hover img {
  transform: scale(1.1);
}

/* Category Title/Button Overlay */
.block1-btn {
  position: absolute;
  left: 50%;
  transform: translate(-50%, -50%);
  background: transparent !important;
  color: white;
  text-decoration: none;
  font-size: 1.1rem;
  font-weight: 300;
  letter-spacing: 3px;
  text-align: center;
  z-index: 2;
  width: 100%;
  text-shadow: 2px 2px 8px rgba(0, 0, 0, 0.3);
  transition: all 0.3s ease;
  font-family: 'Georgia', serif;
  line-height: 1.4;
}

.block1-btn:hover {
  color: white;
  text-shadow: 2px 2px 12px rgba(0, 0, 0, 0.5);
  transform: translate(-50%, -50%) scale(1.05);
}

/* Add dark overlay for better text visibility */
.category-item::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.2);
  z-index: 1;
  transition: background 0.3s ease;
}

.category-item:hover::before {
  background: rgba(0, 0, 0, 0.35);
}

/* Responsive Design */
@media (max-width: 1024px) {
  .category-item {
    flex: 1 1 50%;
    min-height: 350px;
  }
  
  .category h1 {
    font-size: 2rem;
    margin-bottom: 20px;
  }
  
  .block1-btn {
    font-size: 1.5rem;
    letter-spacing: 2px;
  }
}

@media (max-width: 768px) {
  .category {
    padding: 40px 0;
  }
  
  .category-item {
    flex: 1 1 100%;
    min-height: 400px;
  }
  
  .category h1 {
    font-size: 1.75rem;
    margin-bottom: 9px;
  }
  
  .block1-btn {
    font-size: 1.25rem;
    padding: 15px 30px;
  }
}

@media (max-width: 480px) {
  .category-item {
    min-height: 350px;
  }
  
  .category h1 {
    font-size: 1.5rem;
    letter-spacing: 1px;
  }
  
  .block1-btn {
    font-size: 1.1rem;
    letter-spacing: 1.5px;
    padding: 10px 20px;
  }
}

// product card 
.card-img-top {
    padding: 7px;
    border-radius:0;
}
 `}</style>
      {/**************************************************/}
      {/* START MAIN AREA */}
      {/**************************************************/}
      <div className="">
        <Hero />
      </div>
      {/* Start Category Area */}
      <section className="category py-4 bg-gray1">
        <div className="">
          <h1>Categories</h1>

          <div className="row">
            {isCategoriesLoading
              ? Array.from({ length: 3 }).map((_, idx) => (
                  <div key={idx} className="category-item">
                    <Skeleton
                      variant="rectangular"
                      width="100%"
                      height="100%"
                      sx={{ bgcolor: "grey.300" }}
                      animation="wave"
                    />
                  </div>
                ))
              : categories.map((cat, index) => (
                  <div key={index} className="category-item">
                    <Link to={cat.link}>
                      <img src={cat.img} alt={cat.title} />
                    </Link>
                    <Link to={cat.link} className="block1-btn">
                      {cat.title}
                    </Link>
                  </div>
                ))}
          </div>
        </div>
      </section>
      {/* End Category Area */}


      {/* Start New Arrival Products */}
      <section className="new-arrival py-5 px-1">
        <div className="">
          <div className="grid-container-2x">
            <div className="title-align-left">
              <h1>New Arrival Products</h1>
              <p>Explore all the new products</p>
            </div>
            <div className="btn-align-end">
              <Link to="/shop">
                <button className="btn btn-dark btn-see-all">
                  See All <i className="ri-arrow-right-line"></i>
                </button>
              </Link>
            </div>
          </div>
          <br />

          <div className="grid-container new-arrival-products">
            {/* Skeleton Loader */}
            {isProductsLoading
              ? Array.from({ length: 5 }).map((_, idx) => (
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
              : products
                  .filter((product) => product.product_type === "new_arrival")
                  .map((product, index) => (
                    <ProductCard key={index} product={product} />
                  ))}
          </div>
        </div>
      </section>
      {/* End New Arrival Products */}
      <Banner
        image={BannerFour}
        title="Black Collection"
        subtitle="Redefining Luxury, Exclusively"
        buttonOneText="FOR HER"
        buttonOneLink="/collections/womens-black"
        buttonTwoText="FOR HIM"
        buttonTwoLink="/collections/mens-black"
        contentPosition="right"
        contentAlignment="center"
        textColor="#ffffff"
        buttonStyle="outline"
        overlayOpacity={0}
      />
      {/* Start Top Selling Products */}
      <section className="new-arrival py-5 bg-gray1">
                <div className="container">
                    <div className="grid-container-2x">
                        <div className="title-align-left">
                            <h1>Top Selling Products</h1>
                            <p>Explore all the top selling products</p>
                        </div>
                        <div className="btn-align-end">
                            <Link to="/shop">
                                <button className="btn btn-dark btn-see-all">See All <i className="ri-arrow-right-line"></i></button>
                            </Link>
                        </div>
                    </div>
                    <br/><br/>
                    <div className="grid-container new-arrival-products">
                        
                        {isProductsLoading ? (
                            Array.from({ length: 5 }).map((_, idx) => (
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
                            products
                                .filter(product => product.product_type === "top_selling")
                                .map((product, index) => (
                                    <ProductCard
                                        key={index}
                                        product={product}
                                    />
                                ))
                        )}
                    </div>
                </div>
            </section>
      {/* End Top Selling Products */}

      <Banner
        image={BannerFive}
        title="Black Collection"
        subtitle="Redefining Luxury, Exclusively"
        buttonOneText="FOR HER"
        buttonOneLink="/collections/womens-black"
        buttonTwoText="FOR HIM"
        buttonTwoLink="/collections/mens-black"
        contentPosition="left"
        contentAlignment="center"
        textColor="#ffffff"
        buttonStyle="outline"
        overlayOpacity={0}
      />

      {/* Start Trending Products */}
      <section className="new-arrival py-5 px-1">
        <div className="">
          <div className="grid-container-2x">
            <div className="title-align-left">
              <h1>Trending Products</h1>
              <p>Explore all the trending products</p>
            </div>
            <div className="btn-align-end">
              <Link to="/shop">
                <button className="btn btn-dark btn-see-all">
                  See All <i className="ri-arrow-right-line"></i>
                </button>
              </Link>
            </div>
          </div>
          <br />
          <div className="grid-container new-arrival-products">
            {/* Skeleton Loader */}
            {isProductsLoading
              ? Array.from({ length: 5 }).map((_, idx) => (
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
              : products
                  .filter((product) => product.product_type === "trending")
                  .map((product, index) => (
                    <ProductCard key={index} product={product} />
                  ))}
          </div>
        </div>
      </section>
            <Banner
        image={BannerOne}
        title="Black Collection"
        subtitle="Redefining Luxury, Exclusively"
        buttonOneText="FOR HER"
        buttonOneLink="/collections/womens-black"
        buttonTwoText="FOR HIM"
        buttonTwoLink="/collections/mens-black"
        contentPosition="right"
        contentAlignment="center"
        textColor="#ffffff"
        buttonStyle="outline"
        overlayOpacity={0}
      />
      {/* End Trending Products */}
      {/* Start Top Rated Products */}
      <section className="new-arrival py-5 mt-1 bg-gray1">
                <div className="container">
                    <div className="grid-container-2x">
                        <div className="title-align-left">
                            <h1>Top Rated Products</h1>
                            <p>Explore all the top rated products</p>
                        </div>
                        <div className="btn-align-end">
                            <Link to="/shop">
                                <button className="btn btn-dark btn-see-all">See All <i className="ri-arrow-right-line"></i></button>
                            </Link>
                        </div>
                    </div>
                    <br/>
                    <div className="grid-container new-arrival-products">
                        {isProductsLoading ? (
                            Array.from({ length: 5 }).map((_, idx) => (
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
                            products
                                .filter(product => product.product_type === "top_rated")
                                .map((product, index) => (
                                    <ProductCard
                                        key={index}
                                        product={product}
                                    />
                                ))
                        )}
                    </div>
                </div>
            </section>
      {/* End Top Rated Products */}


<div className="mt-1"></div>
      <Banner
        image={BannerTwo}
        title="Black Collection"
        subtitle="Redefining Luxury, Exclusively"
        buttonOneText="FOR HER"
        buttonOneLink="/collections/womens-black"
        buttonTwoText="FOR HIM"
        buttonTwoLink="/collections/mens-black"
        contentPosition="left"
        contentAlignment="center"
        textColor="#ffffff"
        buttonStyle="outline"
        overlayOpacity={0}
      />

      {/* Start All Products */}
      <section className="new-arrival py-5 bg-gray1">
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
          <br />
          <br />

          <div className="grid-container new-arrival-products">
            {/* Skeleton Loader */}
            {isProductsLoading
              ? Array.from({ length: 10 }).map((_, idx) => (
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
              : products
                  .slice(0, visibleCount)
                  .map((product, index) => (
                    <ProductCard key={index} product={product} />
                  ))}
          </div>

          {/* Load More Button */}
          {!isProductsLoading && visibleCount < products.length && (
            <div className="text-center mt-4">
              <button
                className="btn btn-outline-dark py-2 px-4"
                onClick={handleLoadMore}
              >
                Load More
              </button>
            </div>
          )}
        </div>
      </section>
      {/* End All Products */}
      {/**************************************************/}
      <div className="mt-1"></div>
      <Banner
        image={BannerThree}
        title="Black Collection"
        subtitle="Redefining Luxury, Exclusively"
        buttonOneText="FOR HER"
        buttonOneLink="/collections/womens-black"
        buttonTwoText="FOR HIM"
        buttonTwoLink="/collections/mens-black"
        contentPosition="right"
        contentAlignment="center"
        textColor="#ffffff"
        buttonStyle="outline"
        overlayOpacity={0}
      />
      {/* END MAIN AREA */}
      {/**************************************************/}
      <Footer />
    </>
  );
}

export default Home;
