// Firebase setup for Lab Companion.
//
// Leave `firebaseConfig` as null to run with Chrome's on-device model only
// (no cloud fallback). To turn on hybrid AI with Firebase AI Logic:
//   1. Create a Firebase project and add a Web app.
//   2. Firebase console > AI Services > AI Logic > Get started (choose the Gemini Developer API).
//   3. Paste the web app config object below.
//   4. Set up App Check (reCAPTCHA Enterprise) and paste the site key below.
// The web config is not a secret, so it is fine to commit it. Never commit an
// App Check debug token.

export const firebaseConfig = null;
// Example:
// export const firebaseConfig = {
//   apiKey: "AIza...",
//   authDomain: "your-project.firebaseapp.com",
//   projectId: "your-project",
//   storageBucket: "your-project.firebasestorage.app",
//   messagingSenderId: "1234567890",
//   appId: "1:1234567890:web:abc123",
// };

// reCAPTCHA Enterprise site key for App Check (required by Firebase AI Logic).
export const appCheckSiteKey = "";
// "enterprise" (recommended) or "v3"
export const appCheckProvider = "enterprise";

// Cloud model used when the on-device model is not available.
export const cloudModel = "gemini-3.5-flash-lite";

// Firebase JS SDK version loaded from the gstatic CDN (hybrid inference needs 12.5.0+).
export const FIREBASE_SDK_VERSION = "13.4.0";
