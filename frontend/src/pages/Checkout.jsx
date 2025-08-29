import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { formatPrice, formatAddress } from '../utils/formatters';
import { validateForm, addressValidation } from '../utils/validation';
import { PAYMENT_METHODS, SHIPPING_OPTIONS, INDIAN_STATES } from '../utils/constants';

const Checkout = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(false);
  
  // Form Data States
  const [shippingAddress, setShippingAddress] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    addressType: 'home' // home, office, other
  });
  
  const [billingAddress, setBillingAddress] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    addressType: 'home'
  });
  
  const [sameAsShipping, setSameAsShipping] = useState(true);
  const [selectedShipping, setSelectedShipping] = useState('standard');
  const [selectedPayment, setSelectedPayment] = useState('cod');
  const [cartItems, setCartItems] = useState([]);
  const [orderSummary, setOrderSummary] = useState({
    subtotal: 0,
    shipping: 0,
    tax: 0,
    discount: 0,
    total: 0
  });
  
  const [errors, setErrors] = useState({});
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState(null);

  // Mock cart data - replace with actual cart context/API call
  useEffect(() => {
    // Simulate loading cart items
    const mockCartItems = [
      {
        id: 1,
        name: 'Rajasthani Bandhani Saree',
        image: '/images/products/saree1.jpg',
        price: 2500,
        salePrice: 1999,
        quantity: 1,
        size: 'Free Size',
        color: 'Red',
        state: 'Rajasthan'
      },
      {
        id: 2,
        name: 'Punjabi Phulkari Kurta',
        image: '/images/products/kurta1.jpg',
        price: 1800,
        salePrice: 1299,
        quantity: 2,
        size: 'L',
        color: 'Yellow',
        state: 'Punjab'
      }
    ];
    
    setCartItems(mockCartItems);
    calculateOrderSummary(mockCartItems, selectedShipping);
  }, [selectedShipping]);

  const calculateOrderSummary = (items, shippingOption) => {
    const subtotal = items.reduce((sum, item) => {
      return sum + ((item.salePrice || item.price) * item.quantity);
    }, 0);
    
    const shippingCost = SHIPPING_OPTIONS.find(opt => opt.id === shippingOption)?.price || 0;
    const tax = subtotal * 0.18; // 18% GST
    const discount = appliedCoupon ? appliedCoupon.discount : 0;
    const total = subtotal + shippingCost + tax - discount;
    
    setOrderSummary({
      subtotal,
      shipping: shippingCost,
      tax,
      discount,
      total
    });
  };

  const handleAddressChange = (type, field, value) => {
    if (type === 'shipping') {
      setShippingAddress(prev => ({ ...prev, [field]: value }));
      if (sameAsShipping) {
        setBillingAddress(prev => ({ ...prev, [field]: value }));
      }
    } else {
      setBillingAddress(prev => ({ ...prev, [field]: value }));
    }
    
    // Clear errors when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleSameAsShippingChange = (checked) => {
    setSameAsShipping(checked);
    if (checked) {
      setBillingAddress(shippingAddress);
    }
  };

  const validateStep = (step) => {
    let stepErrors = {};
    
    switch (step) {
      case 1: // Shipping Address
        const shippingValidation = validateForm(shippingAddress, addressValidation);
        stepErrors = shippingValidation.errors;
        
        if (!sameAsShipping) {
          const billingValidation = validateForm(billingAddress, addressValidation);
          Object.keys(billingValidation.errors).forEach(key => {
            stepErrors[`billing_${key}`] = billingValidation.errors[key];
          });
        }
        break;
      
      case 2: // Shipping & Payment
        if (!selectedShipping) {
          stepErrors.shipping = 'Please select a shipping option';
        }
        if (!selectedPayment) {
          stepErrors.payment = 'Please select a payment method';
        }
        break;
    }
    
    setErrors(stepErrors);
    return Object.keys(stepErrors).length === 0;
  };

  const handleNextStep = () => {
    if (validateStep(currentStep)) {
      if (currentStep < 3) {
        setCurrentStep(currentStep + 1);
      } else {
        handlePlaceOrder();
      }
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const applyCoupon = () => {
    // Mock coupon validation
    const mockCoupons = {
      'RIWAAZ10': { discount: 200, type: 'fixed', description: '₹200 off' },
      'FESTIVE15': { discount: orderSummary.subtotal * 0.15, type: 'percentage', description: '15% off' }
    };
    
    const coupon = mockCoupons[couponCode.toUpperCase()];
    if (coupon) {
      setAppliedCoupon(coupon);
      calculateOrderSummary(cartItems, selectedShipping);
      setCouponCode('');
    } else {
      setErrors(prev => ({ ...prev, coupon: 'Invalid coupon code' }));
    }
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    calculateOrderSummary(cartItems, selectedShipping);
  };

  const handlePlaceOrder = async () => {
    setLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const orderData = {
        items: cartItems,
        shippingAddress,
        billingAddress: sameAsShipping ? shippingAddress : billingAddress,
        shipping: selectedShipping,
        payment: selectedPayment,
        summary: orderSummary,
        coupon: appliedCoupon
      };
      
      console.log('Order placed:', orderData);
      
      // Navigate to success page
      navigate('/order-success', { state: { orderData } });
      
    } catch (error) {
      console.error('Order failed:', error);
      setErrors(prev => ({ ...prev, order: 'Failed to place order. Please try again.' }));
    } finally {
      setLoading(false);
    }
  };

  const renderStepIndicator = () => (
    <div className="flex items-center justify-center mb-8">
      {[1, 2, 3].map((step) => (
        <div key={step} className="flex items-center">
          <div className={`
            w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold
            ${currentStep >= step 
              ? 'bg-blue-600 text-white' 
              : 'bg-gray-200 text-gray-600'
            }
          `}>
            {step}
          </div>
          {step < 3 && (
            <div className={`
              w-16 h-1 mx-2
              ${currentStep > step ? 'bg-blue-600' : 'bg-gray-200'}
            `} />
          )}
        </div>
      ))}
    </div>
  );

  const renderStep1 = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold mb-6">Shipping Address</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Full Name *
          </label>
          <input
            type="text"
            value={shippingAddress.name}
            onChange={(e) => handleAddressChange('shipping', 'name', e.target.value)}
            className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.name ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Enter your full name"
          />
          {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Phone Number *
          </label>
          <input
            type="tel"
            value={shippingAddress.phone}
            onChange={(e) => handleAddressChange('shipping', 'phone', e.target.value)}
            className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.phone ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Enter 10-digit phone number"
          />
          {errors.phone && <p className="mt-1 text-sm text-red-600">{errors.phone}</p>}
        </div>
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Email Address *
        </label>
        <input
          type="email"
          value={shippingAddress.email}
          onChange={(e) => handleAddressChange('shipping', 'email', e.target.value)}
          className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            errors.email ? 'border-red-500' : 'border-gray-300'
          }`}
          placeholder="Enter your email address"
        />
        {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Address *
        </label>
        <textarea
          value={shippingAddress.address}
          onChange={(e) => handleAddressChange('shipping', 'address', e.target.value)}
          rows={3}
          className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            errors.address ? 'border-red-500' : 'border-gray-300'
          }`}
          placeholder="Enter your complete address"
        />
        {errors.address && <p className="mt-1 text-sm text-red-600">{errors.address}</p>}
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            City *
          </label>
          <input
            type="text"
            value={shippingAddress.city}
            onChange={(e) => handleAddressChange('shipping', 'city', e.target.value)}
            className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.city ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Enter city"
          />
          {errors.city && <p className="mt-1 text-sm text-red-600">{errors.city}</p>}
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            State *
          </label>
          <select
            value={shippingAddress.state}
            onChange={(e) => handleAddressChange('shipping', 'state', e.target.value)}
            className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.state ? 'border-red-500' : 'border-gray-300'
            }`}
          >
            <option value="">Select State</option>
            {INDIAN_STATES.map(state => (
              <option key={state.id} value={state.name}>{state.name}</option>
            ))}
          </select>
          {errors.state && <p className="mt-1 text-sm text-red-600">{errors.state}</p>}
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            PIN Code *
          </label>
          <input
            type="text"
            value={shippingAddress.pincode}
            onChange={(e) => handleAddressChange('shipping', 'pincode', e.target.value)}
            className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.pincode ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Enter PIN code"
            maxLength={6}
          />
          {errors.pincode && <p className="mt-1 text-sm text-red-600">{errors.pincode}</p>}
        </div>
      </div>
      
      {/* Billing Address */}
      <div className="border-t pt-6">
        <div className="flex items-center mb-4">
          <input
            type="checkbox"
            id="sameAsShipping"
            checked={sameAsShipping}
            onChange={(e) => handleSameAsShippingChange(e.target.checked)}
            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
          />
          <label htmlFor="sameAsShipping" className="ml-2 text-sm text-gray-700">
            Billing address same as shipping address
          </label>
        </div>
        
        {!sameAsShipping && (
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Billing Address</h3>
            {/* Repeat billing address form fields - shortened for brevity */}
            <div className="text-sm text-gray-600">
              Billing address form would go here (similar to shipping address)
            </div>
          </div>
        )}
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold mb-6">Shipping & Payment</h2>
      
      {/* Shipping Options */}
      <div>
        <h3 className="text-lg font-medium mb-4">Delivery Options</h3>
        <div className="space-y-3">
          {SHIPPING_OPTIONS.map(option => (
            <label key={option.id} className="flex items-center p-4 border rounded-lg cursor-pointer hover:bg-gray-50">
              <input
                type="radio"
                name="shipping"
                value={option.id}
                checked={selectedShipping === option.id}
                onChange={(e) => setSelectedShipping(e.target.value)}
                className="h-4 w-4 text-blue-600 focus:ring-blue-500"
              />
              <div className="ml-3 flex-1">
                <div className="flex justify-between">
                  <span className="font-medium">{option.name}</span>
                  <span className="font-semibold">
                    {option.price === 0 ? 'FREE' : formatPrice(option.price)}
                  </span>
                </div>
                <p className="text-sm text-gray-600">Delivery in {option.time}</p>
              </div>
            </label>
          ))}
        </div>
        {errors.shipping && <p className="mt-2 text-sm text-red-600">{errors.shipping}</p>}
      </div>
      
      {/* Payment Methods */}
      <div>
        <h3 className="text-lg font-medium mb-4">Payment Methods</h3>
        <div className="space-y-3">
          {PAYMENT_METHODS.map(method => (
            <label key={method.id} className="flex items-center p-4 border rounded-lg cursor-pointer hover:bg-gray-50">
              <input
                type="radio"
                name="payment"
                value={method.id}
                checked={selectedPayment === method.id}
                onChange={(e) => setSelectedPayment(e.target.value)}
                className="h-4 w-4 text-blue-600 focus:ring-blue-500"
              />
              <div className="ml-3">
                <span className="font-medium">{method.name}</span>
              </div>
            </label>
          ))}
        </div>
        {errors.payment && <p className="mt-2 text-sm text-red-600">{errors.payment}</p>}
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold mb-6">Review Your Order</h2>
      
      {/* Order Items */}
      <div className="border rounded-lg p-4">
        <h3 className="font-medium mb-4">Order Items</h3>
        {cartItems.map(item => (
          <div key={item.id} className="flex items-center py-3 border-b last:border-b-0">
            <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-lg" />
            <div className="ml-4 flex-1">
              <h4 className="font-medium">{item.name}</h4>
              <p className="text-sm text-gray-600">Size: {item.size} | Color: {item.color}</p>
              <p className="text-sm text-gray-600">Qty: {item.quantity}</p>
            </div>
            <div className="text-right">
              <p className="font-semibold">{formatPrice(item.salePrice || item.price)}</p>
            </div>
          </div>
        ))}
      </div>
      
      {/* Addresses */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="border rounded-lg p-4">
          <h3 className="font-medium mb-2">Shipping Address</h3>
          <div className="text-sm text-gray-600">
            <p>{shippingAddress.name}</p>
            <p>{shippingAddress.phone}</p>
            <p>{formatAddress(shippingAddress)}</p>
          </div>
        </div>
        
        <div className="border rounded-lg p-4">
          <h3 className="font-medium mb-2">Payment Method</h3>
          <p className="text-sm text-gray-600">
            {PAYMENT_METHODS.find(m => m.id === selectedPayment)?.name}
          </p>
        </div>
      </div>
      
      {errors.order && <p className="text-sm text-red-600">{errors.order}</p>}
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {renderStepIndicator()}
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm p-6">
              {currentStep === 1 && renderStep1()}
              {currentStep === 2 && renderStep2()}
              {currentStep === 3 && renderStep3()}
              
              {/* Navigation Buttons */}
              <div className="flex justify-between mt-8 pt-6 border-t">
                <button
                  onClick={handlePrevStep}
                  disabled={currentStep === 1}
                  className="px-6 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Previous
                </button>
                
                <button
                  onClick={handleNextStep}
                  disabled={loading}
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? 'Processing...' : (currentStep === 3 ? 'Place Order' : 'Continue')}
                </button>
              </div>
            </div>
          </div>
          
          {/* Order Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm p-6 sticky top-4">
              <h3 className="text-lg font-semibold mb-4">Order Summary</h3>
              
              {/* Coupon Code */}
              <div className="mb-4">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    placeholder="Enter coupon code"
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm"
                  />
                  <button
                    onClick={applyCoupon}
                    className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 text-sm"
                  >
                    Apply
                  </button>
                </div>
                {errors.coupon && <p className="mt-1 text-xs text-red-600">{errors.coupon}</p>}
                
                {appliedCoupon && (
                  <div className="mt-2 flex items-center justify-between bg-green-50 p-2 rounded text-sm">
                    <span className="text-green-700">
                      Coupon Applied: {appliedCoupon.description}
                    </span>
                    <button onClick={removeCoupon} className="text-red-600 hover:text-red-800">
                      ×
                    </button>
                  </div>
                )}
              </div>
              
              {/* Price Breakdown */}
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>{formatPrice(orderSummary.subtotal)}</span>
                </div>
                
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span>
                    {orderSummary.shipping === 0 ? 'FREE' : formatPrice(orderSummary.shipping)}
                  </span>
                </div>
                
                <div className="flex justify-between">
                  <span>Tax (GST)</span>
                  <span>{formatPrice(orderSummary.tax)}</span>
                </div>
                
                {orderSummary.discount > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>Discount</span>
                    <span>-{formatPrice(orderSummary.discount)}</span>
                  </div>
                )}
                
                <div className="border-t pt-2 mt-2">
                  <div className="flex justify-between font-semibold text-lg">
                    <span>Total</span>
                    <span>{formatPrice(orderSummary.total)}</span>
                  </div>
                </div>
              </div>
              
              <div className="mt-4 text-xs text-gray-500">
                <p>• Free shipping on orders above ₹999</p>
                <p>• COD charges may apply</p>
                <p>• Price inclusive of all taxes</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;