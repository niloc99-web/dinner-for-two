// Firebase, reduced to the few calls the page needs. Built into ../sync.js by src/build.sh.
import { initializeApp } from 'firebase/app';
import { initializeAuth, indexedDBLocalPersistence, browserLocalPersistence, signInWithEmailAndPassword, signOut, onAuthStateChanged, connectAuthEmulator } from 'firebase/auth';
import { initializeFirestore, persistentLocalCache, persistentMultipleTabManager, connectFirestoreEmulator, collection, doc, setDoc, deleteDoc, onSnapshot } from 'firebase/firestore';

const EMAIL = 'home@dinner.example'; // a label for the shared sign-in, not a real address

window.dinnerSync = config => {
  const app = initializeApp(config);
  const auth = initializeAuth(app, { persistence: [indexedDBLocalPersistence, browserLocalPersistence] });
  const db = initializeFirestore(app, { ignoreUndefinedProperties: true, localCache: persistentLocalCache({ tabManager: persistentMultipleTabManager() }) });
  if (config.emulator) { connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true }); connectFirestoreEmulator(db, '127.0.0.1', 8080); }
  let late = () => {};
  // Offline, a write waits on the phone and is sent later, so don't hold up the next one.
  const settle = p => { let slow = false; p.catch(e => slow && late(e)); return Promise.race([p, new Promise(r => setTimeout(() => { slow = true; r(); }, 1500))]); };
  return {
    onUser: f => onAuthStateChanged(auth, f),
    signIn: password => signInWithEmailAndPassword(auth, EMAIL, password),
    signOut: () => signOut(auth),
    onLateError: f => { late = f; },
    db: {
      collection: c => ({ onSnapshot: (f, err) => onSnapshot(collection(db, c), f, err) }),
      doc: k => { const r = doc(db, ...k.split('/')); return { set: v => settle(setDoc(r, v)), delete: () => settle(deleteDoc(r)) }; },
    },
  };
};
