import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { addDoc, collection, Timestamp } from "firebase/firestore";
import { auth, fireDB } from "./firebaseConfig";

function Signup() {
  const navigate = useNavigate();
  const [userSignup, setUserSignup] = useState({
    name: "",
    email: "",
    password: "",
    role: "user",
  });

  const userSignupFunction = async () => {
    if (
      userSignup.name.trim() === "" ||
      userSignup.email.trim() === "" ||
      userSignup.password.trim() === ""
    ) {
      toast.error("All Fields are required", { duration: 2000 });
      return;
    }

    try {
      // Firebase Auth create user
      const users = await createUserWithEmailAndPassword(
        auth,
        userSignup.email,
        userSignup.password
      );

      // User data for Firestore
      const userData = {
        uid: users.user.uid, // ✅ Storing UID for login query
        name: userSignup.name,
        email: users.user.email,
        role: userSignup.role,
        time: Timestamp.now(),
        date: new Date().toLocaleString("en-US", {
          month: "short",
          day: "2-digit",
          year: "numeric",
        }),
      };

      // Add to Firestore
      const userReference = collection(fireDB, "user");
      await addDoc(userReference, userData);

      // Reset form
      setUserSignup({
        name: "",
        email: "",
        password: "",
        role: "user",
      });

      toast.success("Signup Successfully");
      navigate("/login");
    } catch (error) {
      console.error(error);
      toast.error("Signup Failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-100 to-orange-200 px-4">
      <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-8 space-y-6">
        <h1 className="text-3xl font-bold text-center text-orange-500">
          Sign Up
        </h1>

        {/* Full Name */}
        <input
          type="text"
          placeholder="Full Name"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-orange-400"
          value={userSignup.name}
          onChange={(e) =>
            setUserSignup({ ...userSignup, name: e.target.value })
          }
        />

        {/* Email */}
        <input
          type="email"
          placeholder="Email"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-orange-400"
          value={userSignup.email}
          onChange={(e) =>
            setUserSignup({ ...userSignup, email: e.target.value })
          }
        />

        {/* Password */}
        <input
          type="password"
          placeholder="Password"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-orange-400"
          value={userSignup.password}
          onChange={(e) =>
            setUserSignup({ ...userSignup, password: e.target.value })
          }
        />

        {/* Submit Button */}
        <button
          onClick={userSignupFunction}
          className="w-full bg-orange-500 text-white py-2 rounded-lg hover:bg-orange-600 transition-colors"
        >
          Submit
        </button>

        {/* Login Link */}
        <p className="text-center text-gray-600">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-orange-500 font-semibold hover:underline"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Signup;
