import { ConnectButton } from '@rainbow-me/rainbowkit';

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-md">
        <h1 className="text-2xl font-bold mb-6 text-center">Giriş Yap</h1>
        <div className="flex flex-col space-y-4">
          <ConnectButton />
        </div>
      </div>
    </div>
  );
}
