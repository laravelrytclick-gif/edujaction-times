'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import AuthForm from '@/app/auth/AuthForm';

export default function SignupPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleSignup = async (formData: {
    username: string;
    email?: string;
    password: string;
  }) => {
    setLoading(true);

    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.username,   // REQUIRED by API
          email: formData.email,
          password: formData.password,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message);
        return;
      }

      alert('User registered successfully');
      router.push('/auth/login');
    } catch (error) {
      alert('Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthForm
      type="signup"
      loading={loading}
      onSubmit={handleSignup}
    />
  );
}
