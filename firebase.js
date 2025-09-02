// firebase.js
// Import Firebase SDK
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.22.2/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/9.22.2/firebase-auth.js";
import { getFirestore, doc, setDoc } from "https://www.gstatic.com/firebasejs/9.22.2/firebase-firestore.js";

// Firebase config (เอาจาก Firebase Console ของคุณ)
const firebaseConfig = {
  apiKey: "AIzaSyBNDwADOuC8QdtnA7QeAQSv4gkTtk8ZK2M",
  authDomain: "carbon-man.firebaseapp.com",
  projectId: "carbon-man",
  storageBucket: "carbon-man.appspot.com",
  messagingSenderId: "543958930097",
  appId: "1:543958930097:web:a35a7d07d729d08ede4890"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

// ฟังก์ชันสมัครสมาชิก
export async function signup(email, password) {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    console.log("สมัครสมาชิกสำเร็จ:", userCredential.user);

    // สร้าง document ใน Firestore เก็บข้อมูลเริ่มต้น
    await setDoc(doc(db, "users", userCredential.user.uid), {
      email: email,
      footprints: [],
      createdAt: new Date()
    });

    return userCredential.user;
  } catch (error) {
    console.error("สมัครไม่สำเร็จ:", error.message);
    throw error;
  }
}

// ฟังก์ชันล็อกอิน
export async function login(email, password) {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    console.log("ล็อกอินสำเร็จ:", userCredential.user);
    return userCredential.user;
  } catch (error) {
    console.error("ล็อกอินไม่สำเร็จ:", error.message);
    throw error;
  }
}

// ฟังก์ชันบันทึกข้อมูลคาร์บอนฟุตปริ้นต์
export async function saveFootprint(userId, travel, water, electric) {
  try {
    await setDoc(doc(db, "footprints", userId), {
      travel: travel,
      water: water,
      electric: electric,
      timestamp: new Date()
    });
    console.log("บันทึกคาร์บอนฟุตปริ้นต์สำเร็จ");
  } catch (error) {
    console.error("บันทึกไม่สำเร็จ:", error.message);
  }
}
