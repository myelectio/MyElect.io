import {
  onAuthStateChanged as _onAuthStateChanged,
  onIdTokenChanged as _onIdTokenChanged,
  GoogleAuthProvider,
  type NextOrObserver,
  signInWithPopup,
  type User,
} from "firebase/auth";
import { auth } from "@/lib/firebase/client-app";

export function onAuthStateChanged(cb: NextOrObserver<User>) {
  return _onAuthStateChanged(auth, cb);
}

export function onIdTokenChanged(cb: NextOrObserver<User>) {
  return _onIdTokenChanged(auth, cb);
}

export async function signInWithGoogle() {
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({
    hd: "monash.edu", // Hosted domain
  });
  provider.addScope("profile");
  provider.addScope("email");

  try {
    const { user } = await signInWithPopup(auth, provider);
    return await user.getIdToken();
  } catch (error) {
    console.error("Error signing in with Google", error);
  }
}

export async function signOut() {
  try {
    return auth.signOut();
  } catch (error) {
    console.error("Error signing out with Google", error);
  }
}
