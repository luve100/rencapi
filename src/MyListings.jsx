// src/MyListings.jsx

import { useEffect, useState } from "react";
import { supabase } from "./supabaseClient";

export default function MyListings() {
  const [listings, setListings] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const [editForm, setEditForm] = useState({
    title: "",
    price: "",
    city: "",
    neighbourhood: "",
    category: "",
    description: "",
    phone: "",
    email: "",
  });

  const cityData = {
    Harare: [
      "Borrowdale",
      "Avondale",
      "Mbare",
      "Budiriro",
      "Highfield",
    ],

    Bulawayo: [
      "Nkulumane",
      "Entumbane",
      "Pumula",
      "Cowdray Park",
    ],

    Kwekwe: [
      "Mbizo",
      "Amaveni",
      "Newtown",
      "Msasa",
      "Fitchlea",
    ],

    Gweru: [
      "Mkoba",
      "Senga",
      "Ascot",
      "Nkoba",
      "Blues",
    ],
  };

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

  function startEdit(listing) {
    setEditingId(listing.id);

    setEditForm({
      title: listing.title || "",
      price: listing.price || "",
      city: listing.city || "",
      neighbourhood: listing.neighbourhood || "",
      category: listing.category || "",
      description: listing.description || "",
      phone: listing.phone || "",
      email: listing.email || "",
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  async function saveEdit(id) {
    const { error } = await supabase
      .from("listings")
      .update(editForm)
      .eq("id", id);

    if (!error) {
      alert("Listing updated");
      setEditingId(null);
      fetchListings();
    } else {
      alert(error.message);
    }
  }

  async function deleteListing(id) {
    const confirmDelete = window.confirm(
      "Delete this listing?"
    );

    if (!confirmDelete) return;

    const { error } = await supabase
      .from("listings")
      .delete()
      .eq("id", id);

    if (!error) {
      fetchListings();
    } else {
      alert(error.message);
    }
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f3f4f6",
        padding: "30px",
      }}
    >
      {/* HEADER */}
      <div
        style={{
          marginBottom: "35px",
        }}
      >
        <h1
          style={{
            fontSize: "52px",
            fontWeight: "bold",
            color: "#111827",
            marginBottom: "10px",
          }}
        >
          My Listings
        </h1>

        <p
          style={{
            color: "#6b7280",
            fontSize: "18px",
          }}
        >
          Manage all your listings professionally.
        </p>
      </div>

      {/* EDIT PANEL */}
      {editingId && (
        <div
          style={{
            background: "#ffffff",
            padding: "30px",
            borderRadius: "24px",
            marginBottom: "40px",
            boxShadow:
              "0 10px 30px rgba(0,0,0,0.08)",
          }}
        >
          <h2
            style={{
              marginBottom: "25px",
              fontSize: "30px",
              color: "#111827",
            }}
          >
            Edit Listing
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(250px, 1fr))",
              gap: "18px",
            }}
          >
            <input
              type="text"
              placeholder="Title"
              value={editForm.title}
              onChange={(e) =>
                setEditForm({
                  ...editForm,
                  title: e.target.value,
                })
              }
              style={inputStyle}
            />

            <input
              type="text"
              placeholder="Price"
              value={editForm.price}
              onChange={(e) =>
                setEditForm({
                  ...editForm,
                  price: e.target.value,
                })
              }
              style={inputStyle}
            />

            <select
              value={editForm.city}
              onChange={(e) =>
                setEditForm({
                  ...editForm,
                  city: e.target.value,
                  neighbourhood: "",
                })
              }
              style={inputStyle}
            >
              <option value="">
                Select City
              </option>

              {Object.keys(cityData).map(
                (city) => (
                  <option
                    key={city}
                    value={city}
                  >
                    {city}
                  </option>
                )
              )}
            </select>

            <select
              value={editForm.neighbourhood}
              onChange={(e) =>
                setEditForm({
                  ...editForm,
                  neighbourhood:
                    e.target.value,
                })
              }
              style={inputStyle}
            >
              <option value="">
                Select Neighbourhood
              </option>

              {editForm.city &&
                cityData[
                  editForm.city
                ]?.map((hood) => (
                  <option
                    key={hood}
                    value={hood}
                  >
                    {hood}
                  </option>
                ))}
            </select>

            <select
              value={editForm.category}
              onChange={(e) =>
                setEditForm({
                  ...editForm,
                  category: e.target.value,
                })
              }
              style={inputStyle}
            >
              <option value="">
                Select Category
              </option>

              <option value="Accommodation">
                Accommodation
              </option>

              <option value="Vehicles">
                Vehicles
              </option>

              <option value="Machinery">
                Machinery
              </option>

              <option value="Electronics">
                Electronics
              </option>

              <option value="Services">
                Services
              </option>
            </select>

            <input
              type="text"
              placeholder="Phone"
              value={editForm.phone}
              onChange={(e) =>
                setEditForm({
                  ...editForm,
                  phone: e.target.value,
                })
              }
              style={inputStyle}
            />

            <input
              type="email"
              placeholder="Email"
              value={editForm.email}
              onChange={(e) =>
                setEditForm({
                  ...editForm,
                  email: e.target.value,
                })
              }
              style={inputStyle}
            />
          </div>

          <textarea
            rows="5"
            placeholder="Description"
            value={editForm.description}
            onChange={(e) =>
              setEditForm({
                ...editForm,
                description:
                  e.target.value,
              })
            }
            style={{
              ...inputStyle,
              width: "100%",
              marginTop: "20px",
              resize: "none",
            }}
          />

          <div
            style={{
              display: "flex",
              gap: "15px",
              marginTop: "25px",
            }}
          >
            <button
              onClick={() =>
                saveEdit(editingId)
              }
              style={{
                background:
                  "#2563eb",
                color: "#fff",
                border: "none",
                padding:
                  "14px 28px",
                borderRadius: "12px",
                cursor: "pointer",
                fontWeight: "bold",
                fontSize: "15px",
              }}
            >
              Save Changes
            </button>

            <button
              onClick={() =>
                setEditingId(null)
              }
              style={{
                background:
                  "#e5e7eb",
                color: "#111827",
                border: "none",
                padding:
                  "14px 28px",
                borderRadius: "12px",
                cursor: "pointer",
                fontWeight: "bold",
                fontSize: "15px",
              }}
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* LISTINGS */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(320px, 1fr))",
          gap: "28px",
        }}
      >
        {listings.map((listing) => (
          <div
            key={listing.id}
            style={{
              background: "#fff",
              borderRadius: "22px",
              overflow: "hidden",
              boxShadow:
                "0 10px 30px rgba(0,0,0,0.08)",
              transition: "0.3s",
            }}
          >
            {/* IMAGE */}
            <img
              src={
                listing.image ||
                "https://placehold.co/600x400?text=No+Image"
              }
              alt={listing.title}
              style={{
                width: "100%",
                height: "230px",
                objectFit: "cover",
              }}
            />

            {/* CONTENT */}
            <div
              style={{
                padding: "24px",
              }}
            >
              <h2
                style={{
                  margin: 0,
                  fontSize: "32px",
                  color: "#111827",
                }}
              >
                {listing.title}
              </h2>

              <p
                style={{
                  marginTop: "12px",
                  fontSize: "28px",
                  fontWeight: "bold",
                  color: "#2563eb",
                }}
              >
                ${listing.price}
              </p>

              <p
                style={{
                  marginTop: "14px",
                  color: "#4b5563",
                  fontSize: "18px",
                }}
              >
                {listing.city} •{" "}
                {
                  listing.neighbourhood
                }
              </p>

              <p
                style={{
                  marginTop: "10px",
                  color: "#6b7280",
                }}
              >
                {listing.category}
              </p>

              <div
                style={{
                  display: "flex",
                  gap: "12px",
                  marginTop: "22px",
                }}
              >
                <button
                  onClick={() =>
                    startEdit(listing)
                  }
                  style={{
                    flex: 1,
                    background:
                      "#2563eb",
                    color: "#fff",
                    border: "none",
                    padding:
                      "14px",
                    borderRadius:
                      "12px",
                    cursor:
                      "pointer",
                    fontWeight:
                      "bold",
                    fontSize:
                      "15px",
                  }}
                >
                  Edit
                </button>

                <button
                  onClick={() =>
                    deleteListing(
                      listing.id
                    )
                  }
                  style={{
                    flex: 1,
                    background:
                      "#dc2626",
                    color: "#fff",
                    border: "none",
                    padding:
                      "14px",
                    borderRadius:
                      "12px",
                    cursor:
                      "pointer",
                    fontWeight:
                      "bold",
                    fontSize:
                      "15px",
                  }}
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "15px",
  borderRadius: "14px",
  border: "1px solid #d1d5db",
  fontSize: "15px",
  outline: "none",
  background: "#f9fafb",
  boxSizing: "border-box",
};