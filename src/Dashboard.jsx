import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "./supabaseClient";

export default function Dashboard() {
  const [listings, setListings] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    checkUser();
    fetchListings();
  }, []);

  async function checkUser() {
    const {
      data: { session },
    } = await supabase.auth.getSession();

    if (!session) {
      navigate("/login");
    }
  }

  async function fetchListings() {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return;

    const { data, error } = await supabase
      .from("listings")
      .select("*")
      .eq("user_id", user.id)
      .order("id", { ascending: false });

    if (!error) {
      setListings(data);
    }
  }

  async function handleDelete(id) {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this listing?"
    );

    if (!confirmDelete) return;

   const {
  data: { user },
} = await supabase.auth.getUser();

const { error } = await supabase
  .from("listings")
  .delete()
  .eq("id", id)
  .eq("user_id", user.id);

    if (!error) {
      setListings(listings.filter((item) => item.id !== id));
    }
  }

  async function handleLogout() {
    await supabase.auth.signOut();
    navigate("/");
  }

  return (
    <div className="min-h-screen bg-gray-100">
      
{/* HEADER */}
<div className="bg-white shadow-md px-4 sm:px-6 py-4 sm:py-5 flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-4">
  <div>
    <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
      My Dashboard
    </h1>

    <p className="text-gray-500 mt-1">
      Manage your rental listings
    </p>
  </div>

  <div className="flex flex-wrap gap-2 w-full sm:w-auto">
    <Link
      to="/profile"
      className="flex-1 min-w-[105px] text-center bg-gray-700 hover:bg-gray-800 text-white px-4 py-3 rounded-xl font-semibold"
    >
      Profile
    </Link>

    <Link
      to="/post"
      className="flex-1 min-w-[105px] text-center bg-blue-600 hover:bg-blue-700 text-white px-4 py-3 rounded-xl font-semibold transition"
    >
      + Post Listing
    </Link>

    <button
      onClick={handleLogout}
      className="flex-1 min-w-[105px] bg-red-500 hover:bg-red-600 text-white px-4 py-3 rounded-xl font-semibold transition"
    >
      Logout
    </button>
  </div>
</div>


      {/* CONTENT */}
      <div className="max-w-7xl mx-auto px-6 py-10">
        {listings.length === 0 ? (
          <div className="bg-white rounded-3xl shadow-md p-12 text-center">
            <h2 className="text-3xl font-bold text-gray-800 mb-3">
              No listings yet
            </h2>

            <p className="text-gray-500 mb-8">
              Start posting your rentals and services.
            </p>

            <Link
              to="/post"
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-2xl font-semibold transition"
            >
              Post Your First Listing
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {listings.map((listing) => (
              <div
                key={listing.id}
                className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition duration-300"
              >
                {/* IMAGE */}
                <div className="h-60 bg-gray-200 overflow-hidden">
                  <img
                    src={
                      listing.image_url ||
                      "https://via.placeholder.com/600x400?text=No+Image"
                    }
                    alt={listing.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* DETAILS */}
                <div className="p-5">
                  <div className="flex justify-between items-start mb-3">
                    <h2 className="text-2xl font-bold text-gray-900">
                      {listing.title}
                    </h2>

                    <span className="bg-blue-100 text-blue-700 text-sm px-3 py-1 rounded-full font-semibold">
                      {listing.category}
                    </span>
                  </div>

                  <p className="text-blue-600 text-2xl font-bold mb-2">
                    ${listing.price}
                  </p>

                  <p className="text-gray-500 mb-1">
                    {listing.city} • {listing.neighbourhood}
                  </p>

                  <p className="text-gray-600 line-clamp-2 mb-5">
                    {listing.description}
                  </p>

                  {/* BUTTONS */}
                  <div className="flex gap-3">
                    <Link
                      to={`/edit/${listing.id}`}
                      className="flex-1 text-center bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-3 rounded-xl transition"
                    >
                      Edit
                    </Link>

                    <button
                      onClick={() => handleDelete(listing.id)}
                      className="flex-1 bg-red-500 hover:bg-red-600 text-white font-semibold py-3 rounded-xl transition"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}