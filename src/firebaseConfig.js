import { initializeApp } from 'firebase/app';
import { getAnalytics } from 'firebase/analytics';

const firebaseConfig = {
  apiKey: "AIzaSyBT_jd0FTR1uxXBZETbt3FTNHba-FpI2T8",
  authDomain: "youbet-21.firebaseapp.com",
  projectId: "youbet-21",
  storageBucket: "youbet-21.firebasestorage.app",
  messagingSenderId: "529018169602",
  appId: "1:529018169602:web:80c064611747df107d7a1b",
  measurementId: "G-2RFLSMFCTZ"
};

export const firebaseApp = initializeApp(firebaseConfig);
export const analytics = getAnalytics(firebaseApp);

export default firebaseApp;
