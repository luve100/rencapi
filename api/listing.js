import { supabase } from "../src/supabaseClient.js";

export default async function handler(req, res) {
  const { id } = req.query;

  if (!id) {
    return res.status(400).send("Listing ID is required");
  }

  const { data: listing, error } = await supabase
    .from("listings")
    .select("*")
    .eq("id", id)
    .single();

  if (error || !listing) {
    return res.status(404).send("Listing not found");
  }

  const title = listing.title || "Property on Rencapi";
  const description =
    `${listing.category || "Rental"} for $${listing.price || ""}. ` +
    `Located in ${listing.neighbourhood || ""}, ${listing.city || ""}.`;

  const image =
    listing.image_url ||
    listing.images?.[0] ||
    "https://www.rencapi.com/rencapi-logo.png";

  const url = `https://www.rencapi.com/listing/${listing.id}`;

  const escapeHtml = (value) =>
    String(value).replace(/[&<>"']/g, (char) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    })[char]);

  res.setHeader("Content-Type", "text/html; charset=utf-8");

  return res.status(200).send(`
    <!DOCTYPE html>
    <html>
      <head>
        <title>${escapeHtml(title)} | Rencapi</title>
        <meta name="description" content="${escapeHtml(description)}">

        <meta property="og:type" content="website">
        <meta property="og:site_name" content="Rencapi">
        <meta property="og:title" content="${escapeHtml(title)}">
        <meta property="og:description" content="${escapeHtml(description)}">
        <meta property="og:image" content="${escapeHtml(image)}">
        <meta property="og:url" content="${escapeHtml(url)}">
        <meta property="og:image:alt" content="${escapeHtml(title)}">

        <meta name="twitter:card" content="summary_large_image">
        <meta name="twitter:title" content="${escapeHtml(title)}">
        <meta name="twitter:description" content="${escapeHtml(description)}">
        <meta name="twitter:image" content="${escapeHtml(image)}">

        <meta http-equiv="refresh" content="0;url=${escapeHtml(url)}">
      </head>
      <body>
        Opening Rencapi listing...
      </body>
    </html>
  `);
}