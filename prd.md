# VAJRITA Safety App - Product Requirements Document (PRD)

## 1. Product Overview
VAJRITA is a comprehensive women's safety mobile application designed to provide immediate assistance, secure communication, and preventive safety measures in times of emergency. The platform consists of a mobile client (Android) and a backend API server.

## 2. Platform Architecture
The platform is designed as a client-server architecture:
*   **Mobile App (Client)**: Built with React Native and Expo. It handles user interactions, UI styling, and device hardware features (location, background tracking, SMS generation).
*   **Backend Server**: A Node.js and Express API deployed on Render (`https://vajrita-server.onrender.com`). It acts as the central brain, handling secure authentication, database storage, and real-time WebSocket communication.

> **Crucial Distinction**: The Render server URL does **NOT** host a web interface. It only provides raw API endpoints that the Mobile App communicates with. The user interface (login screens, dashboard, styling) is entirely contained within the compiled Android APK installed on the phone.

## 3. Technology Stack & Tools Used
*   **Mobile App Framework**: React Native + Expo (SDK 55)
*   **UI & Styling**: NativeWind (Tailwind CSS for React Native)
*   **State Management**: Zustand (Local State) + TanStack Query (Server State/API Caching)
*   **Navigation**: Expo Router (File-based routing)
*   **Backend Framework**: Node.js + Express
*   **Database**: MongoDB (User profiles, contacts, active SOS sessions)
*   **Authentication**: Firebase Phone Auth (OTP) + JWT Tokens
*   **Real-time Tracking**: Socket.IO for live location sharing.

## 4. Mobile Frontend Structure & Screens

The mobile application contains a fully styled, cohesive UI with the following core screens:

### 4.1 Authentication Flow
*   **Onboarding**: Welcomes the user and explains app functionality.
*   **Phone Login (`/phone`)**: A screen with styled input fields where the user enters their Name and Phone Number to request an OTP.
*   **OTP Verification (`/otp`)**: A screen to enter the verification code sent via Firebase. Upon success, the app receives a secure token from the backend.

### 4.2 Main Dashboard (`/home`)
Once logged in, the user is presented with a minimal, easy-to-use dashboard containing:
*   An overarching "VAJRITA" Hero Badge.
*   An alert banner if an SOS session is currently active.
*   Stylized action buttons (using custom `MenuButton` components) linking to various features.

### 4.3 Feature Execution & Workflows

#### 1. Emergency SOS (`/sos`)
*   **Execution**: The user presses the SOS button. The app immediately sends an API request to `/api/sos/trigger`.
*   **Connection**: The backend receives the trigger, creates an active SOS session in MongoDB, and automatically sends SMS/WhatsApp messages (using Twilio/Meta APIs) to the user's trusted contacts with a tracking link.
*   **UI**: The app screen transitions to an active SOS state, showing an animated pulsing indicator.

#### 2. Live Tracking (`/tracking`)
*   **Execution**: When tracking is active, the app uses Expo Location to securely poll GPS coordinates in the foreground or background.
*   **Connection**: Coordinates are sent via Socket.IO (`socket.emit("updateLocation")`) directly to the backend, which broadcasts them to anyone viewing the public tracker.

#### 3. Fake Call (`/fake-call`)
*   **Execution**: User sets a timer (e.g., 10 seconds, 1 minute) for a simulated incoming call.
*   **UI**: After the timer finishes, a full-screen, realistic "Incoming Call" screen appears with ringing audio, allowing the user to gracefully exit uncomfortable situations.

#### 4. Emergency Contacts (`/contacts`)
*   **Execution**: Users can add, edit, or remove trusted contacts. 
*   **Connection**: Uses `GET /api/contacts` and `POST /api/contacts` to sync data with MongoDB.

#### 5. Additional Safety Modules
*   **Risk Zones & Safe Places**: Modules to identify high-risk areas or navigate to the nearest safe haven.
*   **Voice Alert**: A module designed to trigger SOS using background voice commands.

## 5. End-to-End Execution on the Phone
When the APK is built and installed on the user's device:
1.  **Launch**: The user taps the VAJRITA app icon. `SplashScreen` shows while `useAuthBootstrap` checks for a saved token in `expo-secure-store`.
2.  **Auth Check**: If no token is found, the user is routed to the Phone Login screen.
3.  **Operation**: The user interacts with styled React Native components. When buttons are pressed (e.g., "Add Contact"), the app makes background HTTP requests to `https://vajrita-server.onrender.com/api/...`.
4.  **Hardware Access**: The app requests native Android permissions (Location, Background Processing) through Expo plugins defined in `app.config.ts`.
5.  **Result**: The user experiences a seamless, natively compiled app experience, completely oblivious to the backend API working behind the scenes.
