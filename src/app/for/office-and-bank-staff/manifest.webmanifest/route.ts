export const dynamic = "force-static";

export function GET() {
  const home = "/for/office-and-bank-staff";
  return Response.json(
    {
      id: home,
      name: "AI Steps for government, office and bank staff",
      short_name: "AI Steps",
      description: "Learn AI, one small step at a time.",
      start_url: `${home}?utm_source=app`,
      scope: home,
      display: "standalone",
      background_color: "#E6EDF3",
      theme_color: "#E6EDF3",
      icons: [
        { src: "/app-icon-192.png", sizes: "192x192", type: "image/png" },
        { src: "/app-icon-512.png", sizes: "512x512", type: "image/png" },
        { src: "/app-icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
      ],
    },
    { headers: { "Content-Type": "application/manifest+json" } },
  );
}
