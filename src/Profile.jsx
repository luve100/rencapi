import { useEffect, useState } from "react";
import { supabase } from "./supabaseClient";

export default function Profile() {
  const [fullName, setFullName] = useState("");
  const [avatar, setAvatar] = useState(null);
  const [avatarUrl, setAvatarUrl] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadProfile();
  }, []);

  async function loadProfile() {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return;

    const { data } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", user.id)
      .single();

    if (data) {
      setFullName(data.full_name || "");
      setAvatarUrl(data.avatar_url || "");
    }
  }

  async function saveProfile() {
    setLoading(true);

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return;

    let uploadedAvatarUrl = avatarUrl;

    if (avatar) {
      const fileName = `${user.id}-${Date.now()}`;

      const { error } = await supabase.storage
        .from("avatars")
        .upload(fileName, avatar);

      if (!error) {
        const { data } = supabase.storage
          .from("avatars")
          .getPublicUrl(fileName);

        uploadedAvatarUrl = data.publicUrl;
      }
    }

    const { data, error } = await supabase
  .from("profiles")
  .upsert({
    id: user.id,
    email: user.email,
    full_name: fullName,
    avatar_url: uploadedAvatarUrl,
  })
  .select();

console.log("PROFILE SAVE DATA:", data);
console.log("PROFILE SAVE ERROR:", error);

if (error) {
  alert(error.message);
} else {
  alert("Profile updated successfully");
}

    setLoading(false);
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-xl mx-auto bg-white p-8 rounded-3xl shadow-xl">

        <h1 className="text-3xl font-bold mb-8">
          My Profile
        </h1>

        <div className="flex flex-col items-center">

          <img
            src={
              avatarUrl ||
              "https://ui-avatars.com/api/?name=User"
            }
            alt=""
            className="w-32 h-32 rounded-full object-cover mb-6"
          />

          <input
            type="text"
            placeholder="Full Name"
            value={fullName}
            onChange={(e) =>
              setFullName(e.target.value)
            }
            className="w-full border rounded-xl p-3 mb-4"
          />

          <input
            type="file"
            accept="image/*"
            onChange={(e) =>
              setAvatar(e.target.files[0])
            }
            className="w-full border rounded-xl p-3 mb-6"
          />

          <button
            onClick={saveProfile}
            disabled={loading}
            className="bg-blue-600 text-white px-8 py-3 rounded-xl"
          >
            {loading
              ? "Saving..."
              : "Save Profile"}
          </button>

        </div>

      </div>
    </div>
  );
}