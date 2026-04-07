# Service Provider Scheduling App

A modern React Native mobile application built with Expo for scheduling appointments with service providers.

## 🚀 Features
- **User Authentication:** Mock registration and login with local persistence.
- **Provider Discovery:** Browse categories and view detailed provider profiles.
- **Smart Scheduling:** Real-time slot selection with duplicate booking prevention.
- **Booking Management:** View upcoming appointments and cancel them with a single tap.

## 🛠️ Tech Stack & Tools
- **Framework:** React Native (Expo SDK)
- **Navigation:** React Navigation (Stack & Bottom Tabs)
- **State Management:** React Context API
- **Storage:** @react-native-async-storage/async-storage
- **Icons:** @expo/vector-icons (Ionicons)

## 📝 Assumptions & Notes
- As per the assignment guidelines, this app uses **Local Storage** for data persistence. No external backend is required.
- **Authentication:** Any email/password combination will work for the mock login process.
- **Data:** Provider data and availability slots are managed via a mock data utility.

## ⚙️ How to Run Locally
1. Clone the repository.
2. Run `npm install`.
3. Run `npx expo start`.
4. Scan the QR code with the Expo Go app.