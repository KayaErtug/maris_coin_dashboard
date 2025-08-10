// src/lib/wallet.ts
import { getDefaultConfig } from '@rainbow-me/rainbowkit';
import { sepolia } from 'wagmi/chains';
import { createConfig } from 'wagmi';

export const wagmiConfig = createConfig(
  getDefaultConfig({
    appName: 'Maris Coin Dashboard',
    projectId: '9bfd52e25eae66031cc4c13fc36f6d9e',
    chains: [sepolia], // Mainnet kullanacaksan ethereum olarak değiştir
    ssr: true,
  }),
);
