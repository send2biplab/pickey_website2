import firebase from 'firebase/app';
import 'firebase/auth';
var firebaseConfig = {
  // apiKey: "AIzaSyBNa6_jnU-iI5hhZ59ArUiWwXdz0VnK25o",
  // authDomain: "pickey-host.firebaseapp.com",
  // projectId: "pickey-host",
  // storageBucket: "pickey-host.appspot.com",
  // messagingSenderId: "615423539206",
  // appId: "1:615423539206:web:deceedf6f153d9d0546b87",
  // measurementId: "G-N5SBRQYFJK"
  apiKey: "AIzaSyBCSZxV3lMLraWPdHvlWWtoyTVXi9BgjjE",
  authDomain: "pickeyapp-98c12.firebaseapp.com",
  projectId: "pickeyapp-98c12",
  storageBucket: "pickeyapp-98c12.appspot.com",
  messagingSenderId: "758579856717",
  appId: "1:758579856717:web:477ee4d5a30c5fb31b2304",
  measurementId: "G-ZMK51QM1D9"
  };
  // Initialize Firebase
  firebase.initializeApp(firebaseConfig);
export default firebase