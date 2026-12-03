export type Role = "customer" | "pro";

/**
 * Saves an early-access signup to the Firestore collection "earlyAccess".
 * The Firebase config comes from /__/firebase/init.json, which Firebase Hosting
 * serves automatically, so this works on the hosted site and not on `npm run dev`.
 * Access is limited by firestore.rules: visitors can add entries but never read them.
 */
async function write(email: string, phone: string, role: Role) {
  const res = await fetch("/__/firebase/init.json");
  if (!res.ok) throw new Error("Firebase config unavailable");
  const config = await res.json();

  // Loaded only when someone signs up, to keep the first page load light.
  const [{ initializeApp, getApps, getApp }, { getFirestore, collection, addDoc, serverTimestamp }] =
    await Promise.all([import("firebase/app"), import("firebase/firestore/lite")]);

  const app = getApps().length ? getApp() : initializeApp(config);
  await addDoc(collection(getFirestore(app), "earlyAccess"), {
    email,
    phone,
    role,
    createdAt: serverTimestamp(),
  });
}

export function saveSignup(email: string, phone: string, role: Role) {
  const timeout = new Promise<never>((_, reject) => setTimeout(() => reject(new Error("Timed out")), 15000));
  return Promise.race([write(email.trim().toLowerCase(), phone, role), timeout]);
}
