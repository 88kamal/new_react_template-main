import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { collection, getDocs, query, where } from "firebase/firestore";
import { useState } from "react";
import { auth, fireDB } from "./firebaseConfig";

function Login() {
  const navigate = useNavigate();

  const [userLogin, setUserLogin] = useState({
    email: "",
    password: "",
  });

  /**========================================================================
   *                          User Login Function
   ========================================================================*/
  const userLoginFunction = async () => {
    if (userLogin.email.trim() === "" || userLogin.password.trim() === "") {
      toast.error("All Fields are required");
      return;
    }

    try {
      // Firebase Auth Login
      const users = await signInWithEmailAndPassword(
        auth,
        userLogin.email,
        userLogin.password
      );

      // Firestore se user data fetch
      const q = query(
        collection(fireDB, "user"),
        where("uid", "==", users?.user?.uid)
      );

      const querySnapshot = await getDocs(q);

      if (!querySnapshot.empty) {
        let userData = null;
        querySnapshot.forEach((doc) => {
          userData = doc.data();
        });

        // LocalStorage me set karo
        localStorage.setItem("user", JSON.stringify(userData));

        setUserLogin({
          email: "",
          password: "",
        });

        toast.success("Login Successfully");

        // Role check karke navigate
        if (userData?.role === "user") {
          navigate("/userdashboard");
        } else {
          navigate("/admindashboard");
        }
      } else {
        toast.error("User data not found");
      }
    } catch (error) {
      console.error(error);
      toast.error("Login Failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-100 to-orange-200 px-4">
      <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-8 space-y-6">
        <h1 className="text-3xl font-bold text-center text-orange-500">
          Login
        </h1>

        {/* Email */}
        <input
          type="email"
          placeholder="Email"
          value={userLogin.email}
          onChange={(e) =>
            setUserLogin({ ...userLogin, email: e.target.value })
          }
          className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-orange-400"
        />

        {/* Password */}
        <input
          type="password"
          placeholder="Password"
          value={userLogin.password}
          onChange={(e) =>
            setUserLogin({ ...userLogin, password: e.target.value })
          }
          className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-orange-400"
        />

        {/* Submit Button */}
        <button
          onClick={userLoginFunction}
          className="w-full bg-orange-500 text-white py-2 rounded-lg hover:bg-orange-600 transition-colors"
        >
          Submit
        </button>

        {/* Signup Link */}
        <p className="text-center text-gray-600">
          Don&apos;t have an account?{" "}
          <Link
            to="/signup"
            className="text-orange-500 font-semibold hover:underline"
          >
            Signup
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
