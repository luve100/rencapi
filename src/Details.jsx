import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { supabase } from "./lib/supabase";

export default function Details() {
  const { id } = useParams();
  const [listing, setListing] = useState(null);

  useEffect(() => {
    getListing();
  }, []);

  async function getListing() {
    const { data } = await supabase
      .from("listings")
      .select("*")
      .eq("id", id)
      .single();

    setListing(data);
  }

  if (!listing) return <p style={{ padding: 20 }}>Loading...</p>;

  return (
    <div style={{ padding: "30px", maxWidth: "800px", margin: "auto" }}>
      
      {listing.image_url && (
        <img
          src={listing.image_url}
          style={{
            width: "100%",
            height: "400px",
            objectFit: "cover",
            borderRadius: "12px"
          }}
        />
      )}

      <h2 style={{ marginTop: "20px" }}>{listing.title}</h2>

      <p style={{ fontSize: "22px", fontWeight: "bold" }}>
        ${listing.price}
      </p>

      <p>📍 {listing.city}</p>
      <p>{listing.neighbourhood}</p>

      <p style={{ marginTop: "20px" }}>
        {listing.description}
      </p>
    </div>
  );
}