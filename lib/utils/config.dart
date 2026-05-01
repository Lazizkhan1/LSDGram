import 'package:firebase_core/firebase_core.dart';
import 'package:google_sign_in/google_sign_in.dart';

class Config {
  static initFirebase() async {
    await Firebase.initializeApp();
    await GoogleSignIn.instance.initialize();
  }
}