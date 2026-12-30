import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { supabase } from "./supabaseClient";

export default function ListingDetails() {
  const { id } = useParams();
const [listing, setListing] = useState(null);
const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    if (id) fetchListing();
  }, [id]);

  async function fetchListing() {
    const { data } = await supabase
      .from("listings")
      .select("*")
      .eq("id", id)
      .single();

    setListing(data);
  }

  function openImage(img) {
  window.history.pushState({ imagePreview: true }, "");
  setSelectedImage(img);
}

useEffect(() => {
  function handleBack() {
    setSelectedImage(null);
  }

  window.addEventListener("popstate", handleBack);

  return () => {
    window.removeEventListener("popstate", handleBack);
  };
}, []);

  if (!listing) {
    return (
      <div className="min-h-screen flex items-center justify-center text-2xl font-semibold">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-6xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden">
<img
  src={
  listing.image_url ||
  listing.images?.[0] ||
  listing.image ||
  "https://via.placeholder.com/1200x600"
}
  alt={listing.title}
  className="w-full h-[500px] object-cover"
/>

{listing.images &&
  listing.images.length > 1 && (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 p-6 bg-gray-50">
      {listing.images.map((img, index) => (
        <img
  key={index}
  src={img}
  alt={`Listing ${index + 1}`}
  onClick={() => openImage(img)}
  className="w-full h-40 object-cover rounded-xl shadow cursor-pointer"
/>
      ))}
    </div>
)}

        <div className="p-8">

          <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-6">

            <div>
              <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold">
                {listing.category}
              </span>

<div className="flex items-center gap-4 mb-4">
  <img
    src={
      listing.owner_avatar ||
      "https://ui-avatars.com/api/?name=User"
    }
    alt=""
    className="w-14 h-14 rounded-full object-cover"
  />

  <div>
    <p className="font-semibold text-lg">
      {listing.owner_name}
    </p>
    <p className="text-gray-500 text-sm">
      Listing Owner
    </p>
  </div>
</div>
              <h1 className="text-5xl font-bold text-gray-900 mt-4">
                {listing.title}
              </h1>

              <p className="text-gray-500 text-lg mt-3">
                📍 {listing.city} • {listing.neighbourhood}
              </p>
            </div>

            <div className="bg-blue-50 p-6 rounded-2xl text-center min-w-[220px]">
              <p className="text-gray-500 text-sm">
                Rental Price
              </p>

              <h2 className="text-4xl font-bold text-blue-600 mt-2">
                ${listing.price}
              </h2>
            </div>

          </div>

          <div className="mt-10">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Description
            </h3>

            <p className="text-gray-700 leading-8 text-lg">
              {listing.description}
            </p>
          </div>

          <div className="mt-12 border-t pt-10">

            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Contact Information
            </h3>

            <div className="grid md:grid-cols-2 gap-6">

              <div className="bg-gray-50 p-6 rounded-2xl">
                <p className="text-gray-500 text-sm mb-2">
                  Phone Number
                </p>

             <p className="text-lg sm:text-xl font-semibold break-words">
  {listing.phone}
</p>
              </div>

              <div className="bg-gray-50 p-6 rounded-2xl">
                <p className="text-gray-500 text-sm mb-2">
                  Email Address
                </p>

               <p className="text-lg sm:text-xl font-semibold break-all">
  {[...new Set((listing.email || "").split(/[\s,;]+/).filter(Boolean))].join(", ")}
</p>
              </div>

            </div>

          </div>

        </div>

      </div>
      {selectedImage && (
  <div
    className="fixed inset-0 bg-black/90 backdrop-blur-sm flex items-center justify-center z-50 p-4"
    onClick={() => window.history.back()}
  >
<img
  src={selectedImage}
  alt="Preview"
  onClick={(e) => e.stopPropagation()}
  className="w-full h-full object-contain"
/>
  </div>
)}
    </div>
  );
}