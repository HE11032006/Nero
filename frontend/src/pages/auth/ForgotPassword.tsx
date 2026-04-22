import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setMessage('If an account exists for ' + email + ', you will receive a password reset link.');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <div className="w-full max-w-md bg-card border border-border rounded-xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-center text-foreground mb-6">Reset Password</h2>
        
        {message && (
          <div className="bg-primary/10 text-primary text-sm p-3 rounded mb-4 text-center">
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1 text-muted-foreground">Email</label>
            <input 
              type="email" 
              required
              className="w-full p-2 border border-border rounded bg-background text-foreground"
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
          </div>
          
          <button 
            type="submit" 
            className="w-full bg-primary text-primary-foreground font-semibold p-2 rounded hover:opacity-90 mt-4"
          >
            Send Reset Link
          </button>
        </form>
        
        <p className="mt-6 text-center text-sm text-muted-foreground">
          Remember your password? <Link to="/login" className="text-primary font-medium hover:underline">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
