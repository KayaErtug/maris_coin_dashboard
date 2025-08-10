// src/components/TestLogin.tsx

import React, { useState } from "react";
import { signInWithGoogle, logout } from "../lib/firebaseAuth";

const TestLogin: React.FC = () => {
  const [user, setUser] = useState<any>(null);

  const handleGoogleLogin = async () => {
    try {
      const loggedInUser = await signInWithGoogle();
      setUser(loggedInUser);
    } catch (error) {
      alert("Giriş başarısız!");
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
      setUser(null);
    } catch (error) {
      alert("Çıkış başarısız!");
    }
  };

  return (
    <div className="p-4">
      {user ? (
        <div>
          <p>Giriş yapan: {user.displayName}</p>
          <button
            onClick={handleLogout}
            className="mt-2 px-4 py-2 bg-red-500 text-white rounded"
          >
            Çıkış Yap
          </button>
        </div>
      ) : (
        <button
          onClick={handleGoogleLogin}
          className="px-4 py-2 bg-blue-500 text-white rounded"
        >
          Google ile Giriş Yap
        </button>
      )}
    </div>
  );
};

export default TestLogin;
