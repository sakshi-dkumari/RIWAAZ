// src/components/common/NewsletterSignup.jsx
import { useState } from 'react';
import '../../index.css';

const NewsletterSignup = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) {
      setMessage('Please enter a valid email address.');
      return;
    }
    // Simulate API call (replace with your actual API endpoint)
    setMessage('Thank you for subscribing!');
    setEmail('');
    setTimeout(() => setMessage(''), 3000); // Clear message after 3s
  };

  return (
    <div className="container-xs py-8">
      <h3 className="text-xl font-bold mb-4 text-[--text-primary]">
        Subscribe to Our Newsletter
      </h3>
      <p className="text-sm text-[--text-muted] mb-4">
        Stay updated with the latest Riwaaz collections and offers!
      </p>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4 sm-up:flex-row sm-up:gap-2">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          className="p-2 rounded-[--radius-md] border border-[--border-secondary] text-sm text-[--text-primary] focus:ring-2 focus:ring-[--riwaaz-orange] outline-none"
        />
        <button
          type="submit"
          className="bg-gradient-to-r from-[--riwaaz-orange] to-[--riwaaz-red] text-white py-2 px-4 rounded-[--radius-md] text-sm font-medium hover:from-orange-600 hover:to-red-600 transition-colors"
        >
          Subscribe
        </button>
      </form>
      {message && (
        <p className={`text-sm mt-2 ${message.includes('Thank') ? 'text-[--success-600]' : 'text-[--error-600]'}`}>
          {message}
        </p>
      )}
    </div>
  );
};

export default NewsletterSignup;