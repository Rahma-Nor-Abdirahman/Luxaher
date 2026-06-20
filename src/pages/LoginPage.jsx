import React, { useState } from "react";
import image from "../assets/image.png";
import supabase from "../lib/supabase";
import { useNavigate } from "react-router-dom"; // 1. Waxaan soo innf darkness (import) gareynay useNavigate

const LoginPage = () => {
  const [activeTab, setActiveTab] = useState("login");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate(); // 2. Waxaan halkan ku qeexnay navigate

  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const [signupData, setSignupData] = useState({
    fullname: "",
    mobile: "",
    email: "",
    address: "",
    password: "",
    confirmPassword: "",
  });

  // LOGIN (GUDUHA SUPABASE)
  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    const { data, error } = await supabase.auth.signInWithPassword({
      email: loginData.email,
      password: loginData.password,
    });

    setLoading(false);

    if (error) {
      alert("Cillad ayaa dhacday: " + error.message);
    } else {
      console.log("User data:", data);
      // TALLAABADA: Markuu login-ku guulaysto (Back to Checkout)
      navigate("/checkout");
    }
  };

  // SIGNUP (GUDUHA SUPABASE)
  const handleSignup = async (e) => {
    e.preventDefault();

    const { fullname, mobile, email, address, password, confirmPassword } =
      signupData;

    if (
      !fullname ||
      !mobile ||
      !email ||
      !address ||
      !password ||
      !confirmPassword
    ) {
      return alert("Please fill all fields!");
    }

    if (password.length < 6)
      return alert("Password must be at least 6 characters!");
    if (password !== confirmPassword) return alert("Passwords do not match!");

    setLoading(true);

    const { data, error } = await supabase.auth.signUp({
      email: email,
      password: password,
      options: {
        data: {
          full_name: fullname,
          mobile_number: mobile,
          address: address,
        },
      },
    });

    setLoading(false);

    if (error) {
      alert("Cillad ayaa dhacday: " + error.message);
    } else {
      setSignupData({
        fullname: "",
        mobile: "",
        email: "",
        address: "",
        password: "",
        confirmPassword: "",
      });

      alert("Akoonkaaga si guul leh ayaa loo sameeyay! 🎉");
      // TALLAABADA: Markuu Signup-ku guulaysto u hage toos Checkout
      navigate("/checkout");
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4 relative"
      style={{
        backgroundImage: `url(${image})`,
        backgroundSize: "cover",
      }}
    >
      {/* overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* card */}
      <div className="relative w-full max-w-md backdrop-blur-xl bg-white/80 rounded-2xl shadow-2xl p-6 border border-white/30">
        {/* header */}
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold text-gray-800">
            {activeTab === "login" ? "Sign In" : "Create Account"}
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            {activeTab === "login"
              ? "Welcome back! Login to continue"
              : "Join us and start your journey"}
          </p>
        </div>

        {/* tabs */}
        <div className="relative flex mb-6 bg-[#F5F3FF] rounded-full p-1">
          <div
            className={`absolute top-1 bottom-1 w-1/2 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 transition-all duration-300 ${
              activeTab === "signup" ? "translate-x-full" : "translate-x-0"
            }`}
          />

          <button
            onClick={() => setActiveTab("login")}
            className={`relative z-10 flex-1 py-2 text-sm font-semibold transition ${
              activeTab === "login" ? "text-white" : "text-gray-600"
            }`}
          >
            Sign In
          </button>

          <button
            onClick={() => setActiveTab("signup")}
            className={`relative z-10 flex-1 py-2 text-sm  font-semibold transition ${
              activeTab === "signup" ? "text-white" : "text-gray-600"
            }`}
          >
            Sign Up
          </button>
        </div>

        {/* LOGIN FORM */}
        {activeTab === "login" && (
          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="email"
              placeholder="Email"
              className="w-full p-3 rounded-xl border bg-white/70
              focus:outline-none focus:ring-2 focus:ring-purple-400 shadow-sm text-gray-800"
              value={loginData.email}
              onChange={(e) =>
                setLoginData({ ...loginData, email: e.target.value })
              }
              required
            />

            <input
              type="password"
              placeholder="Password"
              className="w-full p-3 rounded-xl border bg-white/70
              focus:outline-none focus:ring-2 focus:ring-purple-400 shadow-sm text-gray-800"
              value={loginData.password}
              onChange={(e) =>
                setLoginData({ ...loginData, password: e.target.value })
              }
              required
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600
              text-white font-semibold shadow-md hover:scale-[1.02] transition disabled:opacity-50 cursor-pointer"
            >
              {loading ? "Loading..." : "Sign In"}
            </button>
          </form>
        )}

        {/* SIGNUP FORM */}
        {activeTab === "signup" && (
          <form onSubmit={handleSignup} className="space-y-3">
            <input
              type="text"
              placeholder="Full Name"
              className="w-full p-3 rounded-xl border bg-white/70
              focus:ring-2 focus:ring-purple-400 shadow-sm text-gray-800"
              value={signupData.fullname}
              onChange={(e) =>
                setSignupData({ ...signupData, fullname: e.target.value })
              }
            />

            <input
              type="text"
              placeholder="Mobile Number"
              className="w-full p-3 rounded-xl border bg-white/70
              focus:ring-2 focus:ring-purple-400 shadow-sm text-gray-800"
              value={signupData.mobile}
              onChange={(e) =>
                setSignupData({ ...signupData, mobile: e.target.value })
              }
            />

            <input
              type="email"
              placeholder="Email"
              className="w-full p-3 rounded-xl border bg-white/70
              focus:ring-2 focus:ring-purple-400 shadow-sm text-gray-800"
              value={signupData.email}
              onChange={(e) =>
                setSignupData({ ...signupData, email: e.target.value })
              }
            />

            <input
              type="text"
              placeholder="Address"
              className="w-full p-3 rounded-xl border bg-white/70
              focus:ring-2 focus:ring-purple-400 shadow-sm text-gray-800"
              value={signupData.address}
              onChange={(e) =>
                setSignupData({ ...signupData, address: e.target.value })
              }
            />

            <input
              type="password"
              placeholder="Password"
              className="w-full p-3 rounded-xl border bg-white/70
              focus:ring-2 focus:ring-purple-400 shadow-sm text-gray-800"
              value={signupData.password}
              onChange={(e) =>
                setSignupData({ ...signupData, password: e.target.value })
              }
            />

            <input
              type="password"
              placeholder="Confirm Password"
              className="w-full p-3 rounded-xl border bg-white/70
              focus:ring-2 focus:ring-purple-400 shadow-sm text-gray-800"
              value={signupData.confirmPassword}
              onChange={(e) =>
                setSignupData({
                  ...signupData,
                  confirmPassword: e.target.value,
                })
              }
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600
              text-white font-semibold shadow-md hover:scale-[1.02] transition disabled:opacity-50 cursor-pointer"
            >
              {loading ? "Creating..." : "Create Account"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default LoginPage;