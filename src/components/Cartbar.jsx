import { useNavigate } from "react-router-dom";
import { useCart } from "../CartContext";

function Cartbar() {
  const navigate = useNavigate();

  // Cart Data
  const {
    carts,
    totalPrice,
    removeCart,
    incrementQuantity,
    decrementQuantity,
  } = useCart();

  // CLOSE CART BUTTON
  const closeCartBar = () => {
    const cart = document.querySelector(".cart");
    if (cart) cart.style.right = "-100%";
  };

  const handleCheckout = () => {
    navigate("/checkout");
    closeCartBar();
  };

  const handleViewCart = () => {
    navigate("/view-cart");
    closeCartBar();
  };

  return (
    <section className="cart" style={{
      display: 'flex',
      flexDirection: 'column',
      height: '100%',
      background: '#ffffff'
    }}>
      {/* Header */}
      <div style={{
        padding: '24px 24px 16px',
        borderBottom: '1px solid #f0f0f0'
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '8px'
        }}>
          <h2 style={{
            fontSize: '24px',
            fontWeight: '700',
            color: '#1a1a1a',
            margin: 0
          }}>
            Shopping Cart
          </h2>
          <button 
            onClick={closeCartBar}
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              border: 'none',
              background: '#f5f5f5',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.background = '#e8e8e8';
              e.currentTarget.style.transform = 'scale(1.05)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.background = '#f5f5f5';
              e.currentTarget.style.transform = 'scale(1)';
            }}
          >
            <i className="ri-close-line" style={{ fontSize: '20px', color: '#666' }}></i>
          </button>
        </div>
        <p style={{
          fontSize: '14px',
          color: '#666',
          margin: 0
        }}>
          {carts.length === 0 ? 'No items' : `${carts.length} ${carts.length === 1 ? 'item' : 'items'}`}
        </p>
      </div>

      {/* CART CONTENT */}
      <div style={{
        flex: 1,
        overflowY: 'auto',
        padding: '16px 24px'
      }}>
        {carts.length === 0 ? (
          // Empty State
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            height: '100%',
            textAlign: 'center',
            padding: '40px 20px'
          }}>
            <div style={{
              width: '120px',
              height: '120px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '24px'
            }}>
              <i className="ri-shopping-bag-3-line" style={{ 
                fontSize: '56px', 
                color: '#adb5bd'
              }}></i>
            </div>
            <h3 style={{
              fontSize: '20px',
              fontWeight: '600',
              color: '#1a1a1a',
              marginBottom: '8px'
            }}>
              Your cart is empty
            </h3>
            <p style={{
              fontSize: '14px',
              color: '#666',
              marginBottom: '28px',
              lineHeight: '1.6'
            }}>
              Looks like you haven't added any items yet.<br />
              Start shopping to fill it up!
            </p>
            <button
              onClick={closeCartBar}
              style={{
                padding: '12px 32px',
                background: 'linear-gradient(135deg, #595959ff 0%, #000000ff 100%)',
                color: '#fff',
                border: 'none',
                borderRadius: '12px',
                fontSize: '15px',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'transform 0.2s',
                boxShadow: '0 4px 12px rgba(102, 126, 234, 0.3)'
              }}
              onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
              onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          // Cart Items
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {carts.map((item, index) => {
              // Create unique key based on id, size, and color
              const uniqueKey = `${item.id}-${item.size || 'nosize'}-${item.color || 'nocolor'}-${index}`;
              
              return (
                <div 
                  key={uniqueKey}
                  style={{
                    display: 'flex',
                    gap: '12px',
                    padding: '16px',
                    background: '#fafafa',
                    borderRadius: '12px',
                    transition: 'all 0.2s',
                    position: 'relative'
                  }}
                  onMouseOver={(e) => e.currentTarget.style.background = '#f5f5f5'}
                  onMouseOut={(e) => e.currentTarget.style.background = '#fafafa'}
                >
                  {/* Product Image */}
                  <div style={{
                    width: '70px',
                    height: '70px',
                    borderRadius: '8px',
                    overflow: 'hidden',
                    flexShrink: 0,
                    background: '#fff'
                  }}>
                    <img 
                      src={item.image} 
                      alt={item.name}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover'
                      }}
                    />
                  </div>

                  {/* Product Details */}
                  <div style={{ 
                    flex: 1, 
                    display: 'flex', 
                    flexDirection: 'column', 
                    gap: '6px',
                    paddingRight: '30px'
                  }}>
                    {/* Product Title */}
                    <h6 style={{
                      fontSize: '14px',
                      fontWeight: '600',
                      color: '#1a1a1a',
                      margin: 0,
                      lineHeight: '1.4'
                    }}>
                      {item.name}
                    </h6>
                    
                    {/* Price - Below Title */}
                    <div style={{
                      fontSize: '16px',
                      fontWeight: '700',
                      color: '#1a1a1a'
                    }}>
                      ৳ {item.price}
                    </div>
                    
                    {/* Size & Color Badges */}
                    {(item.size || item.color) && (
                      <div style={{ 
                        display: 'flex', 
                        gap: '6px',
                        flexWrap: 'wrap',
                        marginTop: '2px'
                      }}>
                        {item.size && (
                          <span style={{
                            fontSize: '11px',
                            color: '#555',
                            background: '#fff',
                            padding: '4px 10px',
                            borderRadius: '6px',
                            display: 'inline-flex',
                            alignItems: 'center',
                            fontWeight: '500',
                            border: '1px solid #e8e8e8'
                          }}>
                            <span style={{ fontSize: '10px', marginRight: '3px' }}></span>
                            {item.size}
                          </span>
                        )}

                        {item.color && (
                          <span style={{
                            fontSize: '11px',
                            color: '#555',
                            background: '#fff',
                            padding: '4px 10px',
                            borderRadius: '6px',
                            display: 'inline-flex',
                            alignItems: 'center',
                            fontWeight: '500',
                            border: '1px solid #e8e8e8'
                          }}>
                            <span style={{ fontSize: '10px', marginRight: '3px' }}></span>
                            {item.color}
                          </span>
                        )}
                      </div>
                    )}

                    {/* Quantity Controls - At Bottom */}
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      background: '#fff',
                      padding: '4px',
                      borderRadius: '8px',
                      border: '1px solid #e8e8e8',
                      width: 'fit-content',
                      marginTop: 'auto'
                    }}>
                      <button
                        onClick={() => {
                          console.log('Decrement clicked:', item.id, item.size, item.color);
                          decrementQuantity(item.id, item.size, item.color);
                        }}
                        style={{
                          width: '26px',
                          height: '26px',
                          border: 'none',
                          background: 'transparent',
                          borderRadius: '6px',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '16px',
                          fontWeight: '600',
                          color: '#666',
                          transition: 'all 0.2s'
                        }}
                        onMouseOver={(e) => {
                          e.currentTarget.style.background = '#f5f5f5';
                          e.currentTarget.style.color = '#1a1a1a';
                        }}
                        onMouseOut={(e) => {
                          e.currentTarget.style.background = 'transparent';
                          e.currentTarget.style.color = '#666';
                        }}
                      >
                        −
                      </button>
                      <span style={{
                        fontSize: '13px',
                        fontWeight: '600',
                        color: '#1a1a1a',
                        minWidth: '20px',
                        textAlign: 'center'
                      }}>
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => {
                          console.log('Increment clicked:', item.id, item.size, item.color);
                          incrementQuantity(item.id, item.size, item.color);
                        }}
                        style={{
                          width: '26px',
                          height: '26px',
                          border: 'none',
                          background: 'transparent',
                          borderRadius: '6px',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '16px',
                          fontWeight: '600',
                          color: '#666',
                          transition: 'all 0.2s'
                        }}
                        onMouseOver={(e) => {
                          e.currentTarget.style.background = '#f5f5f5';
                          e.currentTarget.style.color = '#1a1a1a';
                        }}
                        onMouseOut={(e) => {
                          e.currentTarget.style.background = 'transparent';
                          e.currentTarget.style.color = '#666';
                        }}
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Remove Button - Top Right */}
                  <button
                    onClick={() => {
                      console.log('Remove clicked:', item.id, item.size, item.color);
                      removeCart(item.id, item.size, item.color);
                    }}
                    style={{
                      position: 'absolute',
                      top: '12px',
                      right: '12px',
                      width: '26px',
                      height: '26px',
                      border: 'none',
                      background: '#fff',
                      borderRadius: '50%',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      transition: 'all 0.2s',
                      boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
                    }}
                    onMouseOver={(e) => {
                      e.currentTarget.style.background = '#fee';
                      e.currentTarget.style.transform = 'scale(1.1)';
                    }}
                    onMouseOut={(e) => {
                      e.currentTarget.style.background = '#fff';
                      e.currentTarget.style.transform = 'scale(1)';
                    }}
                  >
                    <i className="ri-delete-bin-line" style={{ 
                      fontSize: '14px', 
                      color: '#ef4444'
                    }}></i>
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Footer - Only show when cart has items */}
      {carts.length > 0 && (
        <div style={{
          padding: '20px 24px',
          borderTop: '1px solid #f0f0f0',
          background: '#fafafa'
        }}>
          {/* Total */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '20px'
          }}>
            <span style={{
              fontSize: '16px',
              fontWeight: '600',
              color: '#666'
            }}>
              Total
            </span>
            <span style={{
              fontSize: '24px',
              fontWeight: '700',
              color: '#1a1a1a'
            }}>
              ৳ {totalPrice}
            </span>
          </div>

          {/* Action Buttons */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <button 
              onClick={handleCheckout}
              style={{
                padding: '14px',
                background: 'linear-gradient(135deg, #595959ff 0%, #000000ff 100%)',
                color: '#fff',
                border: 'none',
                borderRadius: '12px',
                fontSize: '15px',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.2s',
                boxShadow: '0 4px 12px rgba(102, 126, 234, 0.3)'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 6px 16px rgba(102, 126, 234, 0.4)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 12px rgba(102, 126, 234, 0.3)';
              }}
            >
              Proceed to Checkout
            </button>
            
            <button 
              onClick={handleViewCart}
              style={{
                padding: '14px',
                background: '#fff',
                color: '#1a1a1a',
                border: '2px solid #e8e8e8',
                borderRadius: '12px',
                fontSize: '15px',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.borderColor = '#d0d0d0';
                e.currentTarget.style.background = '#fafafa';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.borderColor = '#e8e8e8';
                e.currentTarget.style.background = '#fff';
              }}
            >
              View Full Cart
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

export default Cartbar;