import { Routes, Route, Navigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Profile from "./Profile";
import Terms from "./Terms";
import Privacy from "./Privacy";
import Prohibited from "./Prohibited";
import ResetPassword from "./ResetPassword";

import { supabase } from "./supabaseClient";

import Home from "./Home";
import Auth from "./Auth";
import Dashboard from "./Dashboard";
import Post from "./Post";
import Subscription from "./Subscription";
import ListingDetails from "./ListingDetails";
import EditListing from "./EditListing";

export default function App() {
  const [session, setSession] = useState(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setSession(session);
      }
    );

    return () => subscription.unsubscribe();
  }, []);

  return (
    <Routes>
      {/* HOME PAGE */}
      <Route path="/" element={<Home />} />

      {/* LOGIN / SIGNUP */}
      <Route
        path="/auth"
        element={
          !session ? (
            <Auth />
          ) : (
            <Navigate to="/dashboard" />
          )
        }
      />

      {/* USER DASHBOARD */}
      <Route
        path="/dashboard"
        element={
          session ? (
            <Dashboard />
          ) : (
            <Navigate to="/auth" />
          )
        }
      />
      {/* PROFILE */}
<Route
  path="/profile"
  element={
    session ? (
      <Profile />
    ) : (
      <Navigate to="/auth" />
    )
  }
/>
      <Route
  path="/edit/:id"
  element={
    session ? (
      <EditListing />
    ) : (
      <Navigate to="/auth" />
    )
  }
/>

      {/* POST LISTING */}
      <Route
        path="/post"
        element={
          session ? (
            <Post />
          ) : (
            <Navigate to="/auth" />
          )
        }
      />

      {/* SUBSCRIPTION */}
      <Route
        path="/subscription"
        element={<Subscription />}
      />

      {/* LISTING DETAILS */}
      <Route
        path="/listing/:id"
        element={<ListingDetails />}
      />

            {/* TERMS & CONDITIONS */}
      <Route
        path="/terms"
        element={<Terms />}
      />

      {/* PRIVACY POLICY */}
<Route
  path="/privacy"
  element={<Privacy />}
/>

{/* PROHIBITED LISTINGS */}
<Route
  path="/prohibited"
  element={<Prohibited />}
/>

<Route
  path="/reset-password"
  element={<ResetPassword />}
/>
    </Routes>
  );
}