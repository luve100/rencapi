import { useState } from "react";
import { supabase } from "./supabaseClient";
import { useNavigate } from "react-router-dom";

export default function Post() {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [city, setCity] = useState("");
  const [neighbourhood, setNeighbourhood] =
    useState("");
  const [category, setCategory] = useState("");
  const [subcategory, setSubcategory] = useState("");
  const [description, setDescription] =
    useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [images, setImages] = useState([]);

  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
 const {
    data: { user },
  } = await supabase.auth.getUser();

 const { data: subscription, error: subError } = await supabase
  .from("subscriptions")
  .select("*")
  .eq("user_id", user.id)
  .not("plan", "is", null)
  .gt("expires_at", new Date().toISOString())
  .order("created_at", { ascending: false })
  .limit(1)
  .maybeSingle();

console.log(subscription);
console.log(subError);

  if (!subscription) {
    alert("No active subscription found");
    return;
  }

  if (
    subscription.expires_at &&
    new Date(subscription.expires_at) < new Date()
  ) {
    alert("Your subscription has expired");
    return;
  }

const { data, count, error: countError } = await supabase
  .from("listings")
  .select("*", { count: "exact" })
  .eq("user_id", user.id);

console.log("Count error:", countError);
console.log("Count:", count);
console.log("Rows:", data);

if (count >= subscription.listings_allowed) {
  alert(
    `You have reached your limit of ${subscription.listings_allowed} listing(s).\n\nPlease upgrade your subscription to post more listings.`
  );

  navigate("/subscription");

  return;
}

    setLoading(true);

  let imageUrls = [];

for (const image of images) {
  const fileName = `${Date.now()}-${image.name}`;

  const { error: uploadError } =
    await supabase.storage
      .from("listing-images")
      .upload(fileName, image);

  if (uploadError) {
    alert(uploadError.message);
    setLoading(false);
    return;
  }

  const { data } = supabase.storage
    .from("listing-images")
    .getPublicUrl(fileName);

  imageUrls.push(data.publicUrl);
}


const { data: profile } = await supabase
  .from("profiles")
  .select("*")
  .eq("id", user.id)
  .single();

  console.log("USER:", user);
console.log("PROFILE:", profile);

  // Save listing
const { error } = await supabase
  .from("listings")
  .insert([
  {
    title,
    price,
    city,
    neighbourhood,
    category,
subcategory,
description,
    phone,
    email,

    image_url: imageUrls[0] || "",
    images: imageUrls,

    user_id: user.id,

    owner_name: profile?.full_name || "",
    owner_avatar: profile?.avatar_url || "",

    expires_at: subscription.expires_at,
  },
]);

    setLoading(false);

    if (error) {
      alert(error.message);
      return;
    }

    alert("Listing posted successfully");

    navigate("/dashboard");
  }

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden">
        {/* HEADER */}
        <div className="bg-blue-700 text-white p-8">
          <h1 className="text-4xl font-bold">
            Post Listing
          </h1>

          <p className="mt-2 text-blue-100">
            Add your rental, vehicle or equipment
          </p>
        </div>

        {/* FORM */}
        <form
          onSubmit={handleSubmit}
          className="p-8 space-y-6"
        >
          <div>
            <label className="block mb-2 font-semibold text-gray-700">
              Title
            </label>

            <input
              type="text"
              placeholder="e.g Modern House"
              value={title}
              onChange={(e) =>
                setTitle(e.target.value)
              }
              className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label className="block mb-2 font-semibold text-gray-700">
              Price
            </label>

            <input
              type="text"
              placeholder="$120/month"
              value={price}
              onChange={(e) =>
                setPrice(e.target.value)
              }
              className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            <div>
              <label className="block mb-2 font-semibold text-gray-700">
                City
              </label>

              <select
                value={city}
                onChange={(e) =>
                  setCity(e.target.value)
                }
                className="w-full border border-gray-300 rounded-xl px-4 py-3"
                required
              >
                <option value="">
                  Select City
                </option>

                <option>Harare</option>
                <option>Bulawayo</option>
                <option>Kwekwe</option>
                <option>Gweru</option>
                <option>Mutare</option>
              </select>
            </div>

            <div>
              <label className="block mb-2 font-semibold text-gray-700">
                Neighbourhood
              </label>

              <input
                type="text"
                placeholder="e.g Msasa"
                value={neighbourhood}
                onChange={(e) =>
                  setNeighbourhood(
                    e.target.value
                  )
                }
                className="w-full border border-gray-300 rounded-xl px-4 py-3"
                required
              />
            </div>
          </div>

          <div>
            <label className="block mb-2 font-semibold text-gray-700">
              Category
            </label>

            <select
              value={category}
             onChange={(e) => {
  setCategory(e.target.value);
  setSubcategory("");
}}
              className="w-full border border-gray-300 rounded-xl px-4 py-3"
              required
            >
             <option value="">
  Select Category
</option>

<option value="Accommodation">
  Accommodation
</option>

<option value="Vehicle">
  Vehicle
</option>

<option value="Equipment">
  Equipment
</option>

<option value="Land">
  Land
</option>

<option value="Space">
  Space
</option>

<option value="Office">
  Office
</option>

<option value="Commercial">
  Commercial
</option>

<option value="Other">
  Other
</option>
            </select>
          </div>
{(category === "Accommodation" || category === "Space") && (
  <div>
    <label className="block mb-2 font-semibold text-gray-700">
      Subcategory
    </label>

    <select
      value={subcategory}
      onChange={(e) => setSubcategory(e.target.value)}
      className="w-full border border-gray-300 rounded-xl px-4 py-3"
      required
    >
      <option value="">Select Subcategory</option>

      {category === "Accommodation" && (
        <>
          <option value="Hotels">Hotels</option>
          <option value="Lodges">Lodges</option>
          <option value="Housing">Housing (Houses & Cottages)</option>
          <option value="B&B">B&B</option>
          <option value="Student Accommodation">Student Accommodation</option>
        </>
      )}

      {category === "Space" && (
        <>
          <option value="Grounds">Grounds</option>
          <option value="Venues">Venues</option>
        </>
      )}
    </select>
  </div>
)}
          <div>
            <label className="block mb-2 font-semibold text-gray-700">
              Description
            </label>

            <textarea
              rows="5"
              placeholder="Describe your listing..."
              value={description}
              onChange={(e) =>
                setDescription(
                  e.target.value
                )
              }
              className="w-full border border-gray-300 rounded-xl px-4 py-3"
              required
            />
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            <div>
              <label className="block mb-2 font-semibold text-gray-700">
                Phone Number
              </label>

              <input
                type="text"
                placeholder="+263..."
                value={phone}
                onChange={(e) =>
                  setPhone(e.target.value)
                }
                className="w-full border border-gray-300 rounded-xl px-4 py-3"
              />
            </div>

            <div>
              <label className="block mb-2 font-semibold text-gray-700">
                Email
              </label>

              <input
                type="email"
                placeholder="example@gmail.com"
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
                className="w-full border border-gray-300 rounded-xl px-4 py-3"
              />
            </div>
          </div>

  <div>
  <label className="block mb-2 font-semibold text-gray-700">
    Upload Images
  </label>

  <input
    type="file"
    multiple
    accept="image/*"
    onChange={(e) =>
      setImages(
        Array.from(e.target.files).slice(0, 3)
      )
    }
    className="w-full border border-gray-300 rounded-xl px-4 py-3 bg-gray-50"
  />

  <p className="text-sm text-gray-500 mt-2">
    Upload up to 3 images
  </p>

  {images.length > 0 && (
    <div className="grid grid-cols-3 gap-4 mt-4">
      {images.map((image, index) => (
        <img
          key={index}
          src={URL.createObjectURL(image)}
          alt={`Preview ${index + 1}`}
          className="w-full h-32 object-cover rounded-xl border"
        />
      ))}
    </div>
  )}
</div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-700 hover:bg-blue-800 text-white py-4 rounded-xl text-lg font-bold transition"
          >
            {loading
              ? "Posting..."
              : "Post Listing"}
          </button>
        </form>
      </div>
    </div>
  );
}