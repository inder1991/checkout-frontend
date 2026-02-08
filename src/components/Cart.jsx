import React from 'react'

const Cart = ({ items, onProceed }) => {
  return (
    <div className="card">
      <h2>Shopping Cart ({items.length} items)</h2>
      <div style={{ marginTop: '20px' }}>
        {items.map(item => (
          <div key={item.id} className="cart-item">
            <div>
              <div style={{ fontWeight: '600', fontSize: '16px' }}>{item.name}</div>
              <div style={{ color: '#666', fontSize: '14px', marginTop: '4px' }}>
                Quantity: {item.quantity}
              </div>
            </div>
            <div style={{ fontWeight: '600', fontSize: '16px' }}>
              ${(item.price * item.quantity).toFixed(2)}
            </div>
          </div>
        ))}
      </div>
      <button className="btn" onClick={onProceed} style={{ marginTop: '30px' }}>
        Proceed to Payment →
      </button>
    </div>
  )
}

export default Cart
