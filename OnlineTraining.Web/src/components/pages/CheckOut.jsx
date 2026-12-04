import React from 'react'
import { CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { useState } from 'react';
import Layout from '../../common/Layout';

export const CheckOut = () => {
    const stripe = useStripe();
    const elements = useElements();
    const [error, setError] = useState(null);
    const [processing, setProcessing] = useState(false);
    const [succeeded, setSucceeded] = useState(false);
  
    const handleSubmit = async (event) => {
      event.preventDefault();
      setProcessing(true);
  
      if (!stripe || !elements) {
        return;
      }
  
      try {
        // Call your backend to create payment intent
        const response = await fetch('/api/Payments', {
          method: 'POST',
          credentials: 'include',
          headers: {
            'Content-Type': 'application/json',
          },
           // $20.00
        });
        
        const data = await response.json();
  
        const result = await stripe.confirmCardPayment(data.clientSecret, {
          payment_method: {
            card: elements.getElement(CardElement),
          }
        });
  
        if (result.error) {
          setError("err",result.error);
          setSucceeded(false);
        } else {
          setError(null);
          setSucceeded(true);
        }
      } catch (err) {
        setError("error",err);
      }
      
      setProcessing(false);
    };
  
    return (
      <Layout>
          <form onSubmit={handleSubmit} className="payment-form py-10">
        <div className="form-row">
          <label>Card Details:</label>
          <CardElement 
            options={{
              style: {
                base: {
                  fontSize: '16px',
                  color: '#424770',
                  '::placeholder': {
                    color: '#aab7c4',
                  },
                },
                invalid: {
                  color: '#9e2146',
                },
              },
            }}
          />
        </div>
        
        {error && <div className="error">{error}</div>}
        {succeeded && <div className="success">Payment successful!</div>}
        
        <button type="submit" disabled={!stripe || processing}>
          {processing ? 'Processing...' : 'Pay $20'}
        </button>
      </form>
      </Layout>
      
    );
}
