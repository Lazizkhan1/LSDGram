# LSDGram Project Information

## Purpose
A Flutter-based social media application.

## Tech Stack
- **Framework**: Flutter
- **Language**: Dart
- **Backend**: Firebase (Firestore, Auth, Storage)
- **Key Dependencies**:
  - `geolocator`: For location services.
  - `permission_handler`: For managing permissions.
  - `cloud_firestore`: For database.
  - `firebase_auth`: For authentication.
  - `image_picker` & `image_cropper`: For media handling.

## Project Structure
- `lib/`: Contains the Dart source code.
  - `view_models/`: Business logic.
  - `pages/`: UI screens.
  - `landing/`: Entry pages.
- `android/`: Android-specific configuration.
- `ios/`: iOS-specific configuration.
- `assets/`: Static assets like images.

## Development Commands
- **Run**: `flutter run`
- **Build**: `flutter build apk` or `flutter build ios`
- **Lint**: `flutter analyze`
- **Format**: `flutter format .`
- **Dependencies**: `flutter pub get`
