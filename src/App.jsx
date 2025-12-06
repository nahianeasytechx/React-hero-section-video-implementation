import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Bootstrap
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

// Styles
import './assets/css/style.css';
import './assets/css/navbar.css';
import './assets/css/cartbar.css';
import './assets/css/home.css';
import './assets/css/productList.css';
import './assets/css/product.css';
import './assets/css/dark.css';
import './assets/css/profile.css';
import './assets/css/checkout.css';
import './assets/css/viewCart.css';
import './assets/css/login.css';
import './assets/css/form.css';
import './assets/css/header.css';
import './assets/css/category.css';

// Pages
import Home from "./pages/Home";
import Product from "./pages/Product";

import ScrollToTop from "./ScrollToTop";
import PageTracker from './PageTracker.jsx';

function App() {

  return (
    <>
      <Router>
        <ScrollToTop />
        <PageTracker />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/product/:slug" element={<Product />} />
        </Routes>
      </Router>
    </>
  )
}

export default App