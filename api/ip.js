export default function handler(req, res) {
  const ip =
    req.headers["x-forwarded-for"] ||
    req.socket?.remoteAddress ||
    "Unknown";

  console.log("Visitor IP:", ip);

  res.status(200).json({
    ip: ip,
    time: new Date().toISOString()
  });
}
