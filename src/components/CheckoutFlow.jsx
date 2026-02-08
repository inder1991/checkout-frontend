import React, { useState } from 'react'
import Cart from './Cart'
import PaymentForm from './PaymentForm'
import axios from 'axios'

const CheckoutFlow = () => {
  const [step, setStep] = useState('cart')
  const [orderComplete, setOrderComplete] = useState(false)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)

  const [cartItems] = useState([
    { id: 1, name: 'Laptop Pro 15"', price: 1299.99, quantity: 1 },
    { id: 2, name: 'Wireless Mouse', price: 29.99, quantity: 2 },
    { id: 3, name: 'USB-C Cable 2m', price: 19.99, quantity: 1 },
  ])

  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)

  const handlePayment = async (paymentData) => {
    setLoading(true)
    setError(null)

    try {
      // Transform data to match backend's expected format
      const payload = {
        user_email: paymentData.email,
        items: cartItems.map(item => ({
          item_id: `item-${item.id}`,
          quantity: item.quantity
        })),
        payment_method: "credit_card"
      }

      console.log('Sending to backend:', payload)

      const response = await axios.post('/api/checkout', payload)

      if (response.data.success) {
        setOrderComplete(true)
      }
    } catch (err) {
      console.error('Checkout error:', err)
      setError(err.response?.data?.message || 'Payment failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  if (orderComplete) {
    return (
      <div className="card">
        <div className="success-message">
          <h2>✓ Order Confirmed!</h2>
          <p style={{fontSize: '20px', margin: '20px 0'}}>
            Order ID: #{Math.random().toString(36).substr(2, 9).toUpperCase()}
          </p>
          <p>Thank you for your purchase!</p>
          <p>You will receive a confirmation email shortly.</p>
          <button 
            className="btn" 
            onClick={() => window.location.reload()}
            style={{marginTop: '30px', maxWidth: '300px', margin: '30px auto 0'}}
          >
            Place Another Order
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="checkout-grid">
      <div>
        {error && <div className="error-message">❌ {error}</div>}
        
        {step === 'cart' && (
          <Cart 
            items={cartItems} 
            onProceed={() => setStep('payment')} 
          />
        )}
        
        {step === 'payment' && (
          <PaymentForm 
            onSubmit={handlePayment}
            onBack={() => setStep('cart')}
            loading={loading}
          />
        )}
      </div>

      <div className="card">
        <h2>Order Summary</h2>
        <div style={{ marginTop: '20px' }}>
          {cartItems.map(item => (
            <div key={item.id} className="summary-row">
              <span>{item.name} x{item.quantity}</span>
              <span>${(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
        </div>
        <div className="order-summary">
          <div className="summary-row">
            <span>Subtotal</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <div className="summary-row">
            <span>Shipping</span>
            <span>Free</span>
          </div>
          <div className="summary-row">
            <span>Tax (8%)</span>
            <span>${(total * 0.08).toFixed(2)}</span>
          </div>
          <div className="summary-row total">
            <span>Total</span>
            <span>${(total * 1.08).toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CheckoutFlow
