import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';

const firebaseConfig = {
  apiKey: 'AIzaSyD0NgwHyC4tCYvcNYct7Q6AReZi9iEuEQc',
  authDomain: 'maris-c4407.firebaseapp.com',
  projectId: 'maris-c4407',
  storageBucket: 'maris-c4407.appspot.com',
  messagingSenderId: '481017149901',
  appId: '1:481017149901:web:722e7fcb4a3396a8a32c84',
};

export const app = initializeApp(firebaseConfig); // 🔹 BURADA export ekledik
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
