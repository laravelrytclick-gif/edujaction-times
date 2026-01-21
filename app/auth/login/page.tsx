'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import AuthForm from '@/app/auth/AuthForm';

const LoginPage = () => {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (formData: {
    username: string;
    email?: string;
    password: string;
  }) => {
    setLoading(true);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: formData.username, // 🔥 LOGIN USES EMAIL
          password: formData.password,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message);
        return;
      }

      // ✅ Save JWT token
      localStorage.setItem('token', data.token);

      alert('Login successful');
      router.push('/dashboard'); // change if needed
    } catch (error) {
      alert('Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthForm
      type="login"
      onSubmit={handleLogin}
      loading={loading}
    />
  );
};

export default LoginPage;
