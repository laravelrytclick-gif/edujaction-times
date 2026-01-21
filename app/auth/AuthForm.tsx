'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import Link from 'next/link';

interface AuthFormProps {
  type: 'login' | 'signup';
  onSubmit: (formData: { username: string; email?: string; password: string }) => void;
  loading: boolean;
}

const AuthForm: React.FC<AuthFormProps> = ({ type, onSubmit, loading }) => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (type === 'signup' && password !== confirmPassword) {
      alert('Passwords do not match');
      return;
    }

    onSubmit({
      username,
      email: type === 'signup' ? email : undefined,
      password
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background to-card p-4">
      <div className="w-full max-w-md bg-card rounded-2xl shadow-xl border border-card p-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-foreground">
            {type === 'login' ? 'Welcome Back' : 'Create Account'}
          </h1>
          <p className="text-muted-foreground mt-2">
            {type === 'login' 
              ? 'Sign in to continue your education journey' 
              : 'Join us to explore global education opportunities'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <Label htmlFor="username" className="text-foreground">
              Username
            </Label>
            <Input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter your username"
              required
              className="mt-1 bg-background border border-input"
            />
          </div>

          {type === 'signup' && (
            <div>
              <Label htmlFor="email" className="text-foreground">
                Email
              </Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="mt-1 bg-background border border-input"
              />
            </div>
          )}

          <div>
            <Label htmlFor="password" className="text-foreground">
              Password
            </Label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
              className="mt-1 bg-background border border-input"
            />
          </div>

          {type === 'signup' && (
            <div>
              <Label htmlFor="confirmPassword" className="text-foreground">
                Confirm Password
              </Label>
              <Input
                id="confirmPassword"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm your password"
                required
                className="mt-1 bg-background border border-input"
              />
            </div>
          )}

          <Button
            type="submit"
            className="w-full bg-primary text-primary-foreground py-6 rounded-xl font-bold text-lg hover:bg-primary/90"
            disabled={loading}
          >
            {loading ? 'Processing...' : type === 'login' ? 'Sign In' : 'Create Account'}
          </Button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-muted-foreground">
            {type === 'login' 
              ? "Don't have an account? " 
              : "Already have an account? "}
            <Link 
              href={type === 'login' ? '/auth/signup' : '/auth/login'} 
              className="text-primary font-medium hover:underline"
            >
              {type === 'login' ? 'Sign Up' : 'Sign In'}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default AuthForm;