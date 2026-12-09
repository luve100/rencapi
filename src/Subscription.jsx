import { useEffect, useState } from "react";
import { supabase } from "./supabaseClient";
import { useNavigate } from "react-router-dom";

export default function Subscription() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [currentPlan, setCurrentPlan] = useState("");

  useEffect(() => {
    getUser();
  }, []);

  async function getUser() {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      navigate("/auth");
      return;
    }

    setUser(user);

    const { data } = await supabase
      .from("subscriptions")
      .select("*")
      .eq("user_id", user.id)
      .single();

    if (data) {
      setCurrentPlan(data.plan);
    }
  }

  async function choosePlan(
    plan,
    listings,
    featured,
    verified
  ) {
    if (!user) return;

    setLoading(true);

    const expires = new Date();
    expires.setMonth(expires.getMonth() + 1);

    const { error } = await supabase
      .from("subscriptions")
      .upsert({
        user_id: user.id,
        plan,
        listings_allowed: listings,
        featured,
        verified,
        expires_at: expires.toISOString(),
      });

    setLoading(false);

    if (error) {
      alert(error.message);
      return;
    }

    alert(
      `${plan} plan selected successfully!`
    );

    navigate("/dashboard");
  }

  return (
    <div className="min-h-screen bg-gray-100 py-16 px-6">

      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-14">

          <h1 className="text-5xl font-bold">
            Choose Your Plan
          </h1>

          <p className="text-gray-500 mt-4 text-xl">
            Grow your rental business with
            Rencapi
          </p>

          {currentPlan && (
            <div className="mt-6 inline-block bg-blue-100 text-blue-700 px-6 py-3 rounded-full font-semibold">
              Current Plan: {currentPlan}
            </div>
          )}

        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8">

          {/* FREE */}

          <div className="bg-white rounded-3xl p-8 shadow-xl">

            <h2 className="text-3xl font-bold">
              Free Trial
            </h2>

            <h3 className="text-5xl font-bold mt-6">
              Free
            </h3>

            <p className="text-gray-500 mt-2">
              First Month
            </p>

            <ul className="space-y-3 mt-8">

              <li>✓ 1 Listing</li>

              <li>✓ 30 Days</li>

              <li>✓ Marketplace Access</li>

            </ul>

            <button
              disabled={loading}
              onClick={() =>
                choosePlan(
                  "Free Trial",
                  1,
                  false,
                  false
                )
              }
              className="w-full mt-8 bg-gray-800 text-white py-4 rounded-xl font-bold"
            >
              Start Trial
            </button>

          </div>

          {/* BASIC */}

          <div className="bg-white rounded-3xl p-8 shadow-xl">

            <h2 className="text-3xl font-bold">
              Basic
            </h2>

            <h3 className="text-5xl font-bold mt-6">
              $5.99
            </h3>

            <p className="text-gray-500 mt-2">
              Per Month
            </p>

            <ul className="space-y-3 mt-8">

              <li>✓ 1 Listing</li>

              <li>✓ Email Support</li>

            </ul>

            <button
              disabled={loading}
              onClick={() =>
                choosePlan(
                  "Basic",
                  1,
                  false,
                  false
                )
              }
              className="w-full mt-8 bg-blue-600 text-white py-4 rounded-xl font-bold"
            >
              Choose Plan
            </button>

          </div>

          {/* PRO */}

          <div className="bg-white rounded-3xl p-8 shadow-xl border-4 border-yellow-400">

            <div className="bg-yellow-400 inline-block px-4 py-2 rounded-full font-bold mb-5">
              MOST POPULAR
            </div>

            <h2 className="text-3xl font-bold">
              Pro
            </h2>

            <h3 className="text-5xl font-bold mt-6">
              $7.99
            </h3>

            <p className="text-gray-500 mt-2">
              Per Month
            </p>

            <ul className="space-y-3 mt-8">

              <li>✓ 2 Listings</li>

              <li>✓ Featured Listings</li>

              <li>✓ Higher Ranking</li>

            </ul>

            <button
              disabled={loading}
              onClick={() =>
                choosePlan(
                  "Pro",
                  2,
                  true,
                  false
                )
              }
              className="w-full mt-8 bg-yellow-500 text-white py-4 rounded-xl font-bold"
            >
              Choose Pro
            </button>

          </div>

          {/* BUSINESS */}

          <div className="bg-white rounded-3xl p-8 shadow-xl border-4 border-green-500">

            <h2 className="text-3xl font-bold">
              Business
            </h2>

            <h3 className="text-5xl font-bold mt-6">
              $29.99
            </h3>

            <p className="text-gray-500 mt-2">
              Per Month
            </p>

            <ul className="space-y-3 mt-8">

              <li>✓ 15 Listings</li>

              <li>✓ Verified Badge</li>

              <li>✓ Featured Listings</li>

              <li>✓ Agency Profile</li>

              <li>✓ Priority Support</li>

            </ul>

            <button
              disabled={loading}
              onClick={() =>
                choosePlan(
                  "Business",
                  15,
                  true,
                  true
                )
              }
              className="w-full mt-8 bg-green-600 text-white py-4 rounded-xl font-bold"
            >
              Become Business
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}