// src/components/Login.tsx

import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import AuthForm from './AuthForm';

const Login = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-8 p-4">
      <h1 className="text-3xl font-bold">Maris Coin Giriş</h1>

      <div className="flex flex-col gap-4 w-full max-w-md">
        <AuthForm />
        <div className="text-center">
          <p className="mb-2">veya Web3 ile giriş yap:</p>
          <ConnectButton />
        </div>
      </div>
    </div>
  );
};

export default Login;
