export default function handler(req, res) {
  const CLIENT_ID = process.env.CLIENT_ID;
  const REDIRECT_URI = "https://YOUR-PROJECT.vercel.app/api/callback";
  
  const url =
    `https://www.facebook.com/v19.0/dialog/oauth` +
    `?client_id=${CLIENT_ID}` +
    `&redirect_uri=${encodeURIComponent(REDIRECT_URI)}` +
    `&scope=instagram_basic,pages_show_list`;
  
  res.writeHead(302, { Location: url });
  res.end();
}