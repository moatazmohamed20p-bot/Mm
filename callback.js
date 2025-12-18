import fetch from "node-fetch";

export default async function handler(req, res) {
  try {
    const code = req.query.code;
    
    const tokenRes = await fetch(
      `https://graph.facebook.com/v19.0/oauth/access_token` +
      `?client_id=${process.env.CLIENT_ID}` +
      `&redirect_uri=${encodeURIComponent("https://YOUR-PROJECT.vercel.app/api/callback")}` +
      `&client_secret=${process.env.CLIENT_SECRET}` +
      `&code=${code}`
    );
    
    const tokenData = await tokenRes.json();
    const accessToken = tokenData.access_token;
    
    const igRes = await fetch(
      `https://graph.facebook.com/v19.0/me?fields=instagram_accounts{username,followers_count,media_count,biography,profile_picture_url}&access_token=${accessToken}`
    );
    
    const ig = await igRes.json();
    const user = ig.instagram_accounts.data[0];
    
    res.status(200).send(`
      <h2>تم تسجيل الدخول بنجاح ✅</h2>
      <p><b>Username:</b> ${user.username}</p>
      <p><b>Followers:</b> ${user.followers_count}</p>
      <img src="${user.profile_picture_url}" width="120">
    `);
    
  } catch (e) {
    res.status(500).send("حصل خطأ");
  }
}