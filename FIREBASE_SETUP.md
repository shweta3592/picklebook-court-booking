# Firebase Setup Instructions

## Step 1: Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Create a project" or "Add project"
3. Enter project name: `pickleball-court-booking`
4. Choose whether to enable Google Analytics (optional)
5. Click "Create project"

## Step 2: Enable Authentication

1. In your Firebase project, click "Authentication" in the left sidebar
2. Click "Get started"
3. Go to the "Sign-in method" tab
4. Click on "Google" provider
5. Toggle "Enable"
6. Add your support email
7. Click "Save"

## Step 3: Register Web App

1. In Firebase project overview, click the web icon (`</>`)
2. Enter app nickname: `pickleball-frontend`
3. **Check** "Also set up Firebase Hosting" (optional but recommended)
4. Click "Register app"
5. Copy the Firebase configuration object

## Step 4: Add Domain to Authorized Domains

1. In Authentication → Settings → Authorized domains
2. Add `localhost` (should already be there)
3. Add your production domain when you deploy

## Step 5: Update Configuration

Copy the config object from Firebase and replace the placeholder values in:
`frontend/src/firebase.ts`

The config should look like this:
```javascript
const firebaseConfig = {
  apiKey: "your-api-key",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "your-app-id"
}
```

## Step 6: Test Authentication

1. Start your development server: `npm run dev`
2. Click "Sign In" button
3. Try logging in with your Google account
4. Check if user profile appears in navigation

## Security Rules (Optional)

If you plan to use Firestore database later:
1. Go to Firestore Database
2. Create database in test mode
3. Set up security rules as needed

## Production Deployment

When ready to deploy:
1. Update authorized domains in Firebase
2. Add production environment variables
3. Configure Firebase Hosting (if enabled)