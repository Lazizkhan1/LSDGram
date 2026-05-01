import 'package:firebase_auth/firebase_auth.dart';
import 'package:flutter/foundation.dart';

class UserViewModel extends ChangeNotifier {
  User? user;
  FirebaseAuth auth = FirebaseAuth.instance;

  UserViewModel() {
    setUser();
    // Listen to auth state changes to keep user updated automatically
    auth.authStateChanges().listen((User? newUser) {
      user = newUser;
      notifyListeners();
    });
  }

  setUser() {
    user = auth.currentUser;
    notifyListeners();
  }
}

