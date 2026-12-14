
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { supabase } from "./supabaseClient";

export default function Auth() {
  const navigate = useNavigate();

  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleAuth(e) {
    e.preventDefault();

    if (!isLogin && !acceptedTerms) {
      alert("Please accept the Terms & Conditions and Privacy Policy.");
      return;
    }

    setLoading(true);

    try {
      // LOGIN
      if (isLogin) {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (error) {
          alert(error.message);
        } else {
          navigate("/dashboard");
        }
      }

      // SIGNUP
      else {
        const { error } = await supabase.auth.signUp({
          email,
          password,
        });

        if (error) {
          alert(error.message);
        } else {
          alert("Account created successfully");
          setIsLogin(true);
          setAcceptedTerms(false);
        }
      }
    } catch (err) {
      alert(err.message);
    }

    setLoading(false);
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <form
        onSubmit={handleAuth}
        className="bg-white w-full max-w-md rounded-3xl shadow-xl p-8"
      >
        <div className="flex justify-center mb-6">
          <div className="w-20 h-20 rounded-full bg-blue-700 flex items-center justify-center text-white text-3xl font-bold">
            R
          </div>
        </div>

        <h1 className="text-5xl font-bold text-center mb-2">
          {isLogin ? "Welcome Back" : "Create Account"}
        </h1>

        <p className="text-center text-gray-500 mb-8">
          {isLogin ? "Sign in to continue" : "Join Rencapi today"}
        </p>

        <div className="mb-5">
          <label className="block font-semibold mb-2">
            Email
          </label>

          <input
            type="email"
            placeholder="Enter email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border border-gray-300 rounded-2xl p-4 outline-none focus:border-blue-600"
            required
          />
        </div>

        <div className="mb-6">
          <label className="block font-semibold mb-2">
            Password
          </label>

          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border border-gray-300 rounded-2xl p-4 outline-none focus:border-blue-600"
            required
          />
        </div>

        {!isLogin && (
          <div className="mb-6 text-sm text-gray-600">
            <label className="flex items-start gap-2">
              <input
                type="checkbox"
                checked={acceptedTerms}
                onChange={(e) => setAcceptedTerms(e.target.checked)}
                className="mt-1"
                required
              />

              <span>
                I agree to Rencapi's{" "}
                <Link to="/terms" className="text-blue-700 font-semibold">
                  Terms & Conditions
                </Link>{" "}
                and{" "}
                <Link to="/privacy" className="text-blue-700 font-semibold">
                  Privacy Policy
                </Link>.
              </span>
            </label>
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-700 hover:bg-blue-800 text-white font-bold py-4 rounded-2xl transition"
        >
          {loading
            ? "Please wait..."
            : isLogin
            ? "Sign In"
            : "Create Account"}
        </button>

        <p className="text-center mt-8 text-gray-600">
          {isLogin
            ? "Don't have an account?"
            : "Already have an account?"}

          <button
            type="button"
            onClick={() => {
              setIsLogin(!isLogin);
              setAcceptedTerms(false);
            }}
            className="ml-2 text-blue-700 font-bold"
          >
            {isLogin ? "Sign Up" : "Sign In"}
          </button>
        </p>
      </form>
    </div>
  );
}
