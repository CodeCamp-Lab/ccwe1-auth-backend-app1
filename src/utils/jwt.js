import jwt from "jsonwebtoken";

export function generateToken(userId) {
  const token = jwt.sign({ userId }, process.env.SECERT_KEY, {
    algorithm: "HS256",
    expiresIn: "1h",
  });

  return token;
}
