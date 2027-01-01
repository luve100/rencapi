import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "./supabaseClient";

export default function Home() {
  async function shareListing(listing) {
  const listingUrl = `${window.location.origin}/listing/${listing.id}`;

  if (navigator.share) {
    try {
      await navigator.share({
        title: listing.title,
        text: `Check out this listing on Rencapi: ${listing.title}`,
        url: listingUrl,
      });
    } catch (error) {
      if (error.name !== "AbortError") {
        console.error("Sharing failed:", error);
      }
    }
  } else {
    await navigator.clipboard.writeText(listingUrl);
    alert("Listing link copied!");
  }
}
  const [listings, setListings] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedCity, setSelectedCity] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedSubcategory, setSelectedSubcategory] = useState("");

  useEffect(() => {
    fetchListings();
  }, []);

  async function fetchListings() {
    const { data, error } = await supabase
      .from("listings")
      .select("*")
      .order("id", { ascending: false });

    if (!error) {
      setListings(data);
    }
  }

  const filteredListings = listings.filter((listing) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
  listing.title
    ?.toLowerCase()
    .includes(searchText) ||

  listing.description
    ?.toLowerCase()
    .includes(searchText) ||

  listing.city
    ?.toLowerCase()
    .includes(searchText) ||

  listing.neighbourhood
    ?.toLowerCase()
    .includes(searchText) ||

  listing.category
    ?.toLowerCase()
    .includes(searchText) ||

  listing.owner_name
    ?.toLowerCase()
    .includes(searchText);

    const matchesCity = selectedCity
      ? listing.city === selectedCity
      : true;
const matchesCategory = selectedCategory
  ? listing.category === selectedCategory
  : true;

const matchesSubcategory = selectedSubcategory
  ? listing.subcategory === selectedSubcategory
  : true;
return (
  matchesSearch &&
  matchesCity &&
  matchesCategory &&
  matchesSubcategory
);
  });

  return (
    <div className="bg-gray-100 min-h-screen">
      {/* HEADER */}
    
<header className="bg-white shadow-md md:sticky md:top-0 md:z-50">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex flex-col sm:flex-row justify-between items-center gap-3">

    {/* LOGO */}
    <div className="flex items-center gap-3">
      <img
        src="/rencapi-logo.png"
        alt="Rencapi Logo"
        className="h-10 sm:h-15 w-auto object-contain"
      />

      <div>
        <h1 className="text-lg sm:text-4xl font-extrabold text-gray-900">
          Rencapi
        </h1>

        <p className="text-gray-500 text-sm sm:text-lg">
          Rentals & Listings
        </p>
      </div>
    </div>

    {/* NAVIGATION */}
    <nav className="flex flex-wrap items-center justify-center gap-4 sm:gap-8 text-sm sm:text-xl font-semibold">
      <a href="/" className="text-gray-700 hover:text-blue-700 transition">
        Home
      </a>

      <a href="#about" className="text-gray-700 hover:text-blue-700 transition">
        About
      </a>

      <Link to="/auth" className="text-gray-700 hover:text-blue-700 transition">
        Login
      </Link>

      <Link
        to="/auth"
        className="bg-blue-700 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-xl shadow-lg hover:bg-blue-800 transition"
      >
        Sign Up
      </Link>
    </nav>

  </div>
</header>

      {/* HERO SECTION */}
      <section className="max-w-7xl mx-auto px-6 py-16 flex flex-col md:flex-row items-center justify-between gap-12">
        {/* LEFT SIDE */}
        <div className="max-w-2xl">
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight">
            Find Rentals,
            <br />
            Cars & Equipment
            <br />
            Near You
          </h2>

         <p className="text-base sm:text-xl md:text-2xl text-gray-600 mt-4 sm:mt-6 leading-relaxed">
            Discover houses, vehicles, machinery and rentals across Zimbabwe
            with ease.
          </p>

          <div className="flex flex-wrap gap-3 sm:gap-6 mt-6 sm:mt-10">
            <Link
              to="/auth"
              className="bg-blue-700 text-white px-10 py-5 rounded-2xl text-2xl font-bold shadow-lg hover:bg-blue-800 transition"
            >
              Get Started
            </Link>

            <a
              href="#listings"
              className="bg-white border border-gray-300 px-10 py-5 rounded-2xl text-2xl font-bold hover:bg-gray-100 transition"
            >
              Explore Listings
            </a>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="w-full md:w-[600px]">
          <img
            src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1200"
            alt="Rental"
            className="rounded-3xl shadow-2xl object-cover h-[450px] w-full"
          />
        </div>
      </section>

      {/* SEARCH SECTION */}
      <section
        id="listings"
        className="max-w-7xl mx-auto px-4 sm:px-6 pb-10 w-full"
      >
        <div className="bg-white rounded-3xl shadow-lg p-5 sm:p-8 w-full min-w-0">
          <h2 className="text-3xl sm:text-5xl font-bold mb-8">
            Explore Listings
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 w-full min-w-0">
            {/* SEARCH */}
            <input
              type="text"
              placeholder="Search by listing, city, neighbourhood, category or user..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full min-w-0 box-border border border-gray-300 rounded-2xl p-5 text-xl outline-none focus:border-blue-600"
            />

            {/* CITY FILTER */}
            <select
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              className="w-full min-w-0 box-border border border-gray-300 rounded-2xl p-5 text-xl outline-none focus:border-blue-600"
            >
              <option value="">All Cities</option>
              <option value="Harare">Harare</option>
              <option value="Bulawayo">Bulawayo</option>
              <option value="Kwekwe">Kwekwe</option>
              <option value="Gweru">Gweru</option>
              <option value="Mutare">Mutare</option>
            </select>

            {/* CATEGORY FILTER */}
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full min-w-0 box-border border border-gray-300 rounded-2xl p-5 text-xl outline-none focus:border-blue-600"
            >
              <option value="">All Categories</option>
              <option value="Accommodation">Accommodation</option>
              <option value="Vehicle">Vehicle</option>
              <option value="Equipment">Equipment</option>
              <option value="Land">Land</option>
              <option value="Space">Space</option>
              <option value="Office">Office</option>
              <option value="Commercial">Commercial</option>
              <option value="Other">Other</option>
            </select>
            {(selectedCategory === "Accommodation" ||
  selectedCategory === "Space") && (
  <select
    value={selectedSubcategory}
    onChange={(e) => setSelectedSubcategory(e.target.value)}
    className="w-full min-w-0 box-border border border-gray-300 rounded-2xl p-5 text-xl"
  >
    <option value="">All Subcategories</option>

    {selectedCategory === "Accommodation" && (
      <>
        <option value="Hotels">Hotels</option>
        <option value="Lodges">Lodges</option>
        <option value="Housing">Housing</option>
        <option value="B&B">B&B</option>
        <option value="Student Accommodation">Student Accommodation</option>
      </>
    )}

    {selectedCategory === "Space" && (
      <>
        <option value="Grounds">Grounds</option>
        <option value="Venues">Venues</option>
      </>
    )}
  </select>
)}
          </div>
        </div>
      </section>

      {/* LISTINGS */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        {search ||
        selectedCity ||
        selectedCategory ? (
          filteredListings.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {filteredListings.map(
                (listing) => (
                  <div
                    key={listing.id}
                    className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition"
                  >
                  <img
                    src={
                      listing.image_url ||
                      listing.images?.[0] ||
                      listing.image ||
                      "https://via.placeholder.com/400x300?text=No+Image"
                    }
                    alt={listing.title}
                    className="w-full h-48 sm:h-64 object-cover"
                  />

                    <div className="p-6">

  <div className="flex items-center gap-3 mb-4">
    <img
      src={
        listing.owner_avatar ||
        "https://ui-avatars.com/api/?name=User"
      }
      alt=""
      className="w-10 h-10 rounded-full object-cover"
    />

    <span className="font-semibold text-gray-800">
      {listing.owner_name || "User"}
    </span>
  </div>

  <h3 className="text-2xl font-bold text-gray-900">
    {listing.title}
  </h3>

  <p className="text-blue-700 text-xl font-bold mt-2">
    ${listing.price}
  </p>

                      <p className="text-gray-500 mt-2">
                        {listing.city} •{" "}
                        {
                          listing.neighbourhood
                        }
                      </p>

                      <p className="text-gray-600 mt-4 line-clamp-3">
                        {
                          listing.description
                        }
                      </p>

                      <Link
                        to={`/listing/${listing.id}`}
                        className="inline-block mt-5 bg-blue-700 text-white px-5 py-3 rounded-xl font-semibold hover:bg-blue-800 transition"
                      >
                        View Details
                      </Link>

                      <button
  type="button"
  onClick={() => shareListing(listing)}
  className="inline-block mt-3 ml-2 bg-green-600 text-white px-5 py-3 rounded-xl font-semibold hover:bg-green-700 transition"
>
  Share Listing
</button>
                    </div>
                  </div>
                )
              )}
            </div>
          ) : (
            <div className="bg-white rounded-3xl p-16 text-center shadow-lg">
              <h3 className="text-3xl font-bold text-gray-800">
                No listings found
              </h3>

              <p className="text-gray-500 mt-3 text-lg">
                Try changing your
                search or filters.
              </p>
            </div>
          )
        ) : (
          <div className="bg-white rounded-3xl p-20 text-center shadow-lg">
            <h3 className="text-4xl font-bold text-gray-800">
              Search Rentals &
              Listings
            </h3>

            <p className="text-gray-500 mt-4 text-xl">
              Use the search bar or
              filters above to
              explore listings.
            </p>
          </div>
        )}
      </section>

      {/* ABOUT */}
      <section
        id="about"
        className="bg-white py-20 px-6"
      >
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-5xl font-bold mb-8">
            About Rencapi
          </h2>

          <p className="text-2xl text-gray-600 leading-relaxed">
            Rencapi is a Zimbabwean
            rental and listings
            platform designed to
            connect people with
            houses, cars, machinery
            and equipment quickly
            and easily.
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-12">
          {/* BRAND */}
          <div>
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-blue-700 rounded-2xl flex items-center justify-center text-white text-3xl font-bold">
                R
              </div>

              <div>
                <h3 className="text-3xl font-bold">
                  Rencapi
                </h3>

                <p className="text-gray-400">
                  Rentals & Listings
                </p>
              </div>
            </div>

            <p className="text-gray-400 mt-6 leading-relaxed">
              Zimbabwe’s trusted
              platform for rentals,
              properties, vehicles
              and equipment listings.
            </p>
          </div>

         {/* LINKS */}
<div>
  <h4 className="text-2xl font-bold mb-5">
    Quick Links
  </h4>

  <div className="flex flex-col gap-3 text-gray-400">

    <a
      href="/"
      className="hover:text-white transition"
    >
      Home
    </a>

    <a
      href="#about"
      className="hover:text-white transition"
    >
      About
    </a>

    <a
      href="#listings"
      className="hover:text-white transition"
    >
      Listings
    </a>

    <Link
      to="/auth"
      className="hover:text-white transition"
    >
      Login
    </Link>

    <Link
      to="/terms"
      className="hover:text-white transition"
    >
      Terms & Conditions
    </Link>

    <Link
      to="/privacy"
      className="hover:text-white transition"
    >
      Privacy Policy
    </Link>

    <Link
      to="/prohibited"
      className="hover:text-white transition"
    >
      Prohibited Listings
    </Link>

  </div>
</div>

          {/* CONTACT */}
          <div>
            <h4 className="text-2xl font-bold mb-5">
              Contact
            </h4>

            <div className="flex flex-col gap-3 text-gray-400">
              <p>
                Email:
                info@rencapi.com
              </p>

              <p>
                Phone: +263 77 183 2607
            
              </p>

              <p>Zimbabwe</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-500">
          © 2026 Rencapi. All rights
          reserved.
        </div>
      </footer>
    </div>
  );
}