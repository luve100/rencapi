import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { supabase } from "./supabaseClient";

export default function EditListing() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState({
    title: "",
    price: "",
    city: "",
    neighbourhood: "",
    category: "",
    description: "",
  });

  useEffect(() => {
    fetchListing();
  }, []);

  async function fetchListing() {
    const { data, error } = await supabase
      .from("listings")
      .select("*")
      .eq("id", id)
      .single();

    if (!error && data) {
      setFormData({
        title: data.title || "",
        price: data.price || "",
        city: data.city || "",
        neighbourhood: data.neighbourhood || "",
        category: data.category || "",
        description: data.description || "",
      });
    }

    setLoading(false);
  }

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const { error } = await supabase
      .from("listings")
      .update(formData)
      .eq("id", id);

    if (!error) {
      alert("Listing updated successfully!");
      navigate("/dashboard");
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-2xl font-semibold">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-xl p-8">

        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          Edit Listing
        </h1>

        <p className="text-gray-500 mb-8">
          Update your rental listing information
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">

          {/* TITLE */}
          <div>
            <label className="block mb-2 font-semibold text-gray-700">
              Title
            </label>

            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Listing title"
              className="w-full border border-gray-300 rounded-2xl p-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          {/* PRICE */}
          <div>
            <label className="block mb-2 font-semibold text-gray-700">
              Price
            </label>

            <input
              type="text"
              name="price"
              value={formData.price}
              onChange={handleChange}
              placeholder="$120/day"
              className="w-full border border-gray-300 rounded-2xl p-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          {/* CITY + NEIGHBOURHOOD */}
          <div className="grid md:grid-cols-2 gap-6">

            <div>
              <label className="block mb-2 font-semibold text-gray-700">
                City
              </label>

              <input
                type="text"
                name="city"
                value={formData.city}
                onChange={handleChange}
                placeholder="Harare"
                className="w-full border border-gray-300 rounded-2xl p-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <div>
              <label className="block mb-2 font-semibold text-gray-700">
                Neighbourhood
              </label>

              <input
                type="text"
                name="neighbourhood"
                value={formData.neighbourhood}
                onChange={handleChange}
                placeholder="Borrowdale"
                className="w-full border border-gray-300 rounded-2xl p-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

          </div>

          {/* CATEGORY */}
          <div>
            <label className="block mb-2 font-semibold text-gray-700">
              Category
            </label>

            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-2xl p-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            >
              <option value="">Select Category</option>
              <option value="House">House</option>
              <option value="Vehicle">Vehicle</option>
              <option value="Equipment">Equipment</option>
              <option value="Land">Land</option>
              <option value="Space">Space</option>
              <option value="Other">Other</option>
            </select>
          </div>

          {/* DESCRIPTION */}
          <div>
            <label className="block mb-2 font-semibold text-gray-700">
              Description
            </label>

            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="5"
              placeholder="Describe your listing..."
              className="w-full border border-gray-300 rounded-2xl p-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          {/* BUTTONS */}
          <div className="flex gap-4 pt-4">

            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-2xl font-semibold transition"
            >
              Save Changes
            </button>

            <button
              type="button"
              onClick={() => navigate("/dashboard")}
              className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-8 py-4 rounded-2xl font-semibold transition"
            >
              Cancel
            </button>

          </div>

        </form>
      </div>
    </div>
  );
}