const { SignJWT, jwtVerify } = require("jose");

const JWT_SECRET = process.env.JWT_SECRET || "secret123";
const JWT_ISSUER = process.env.JWT_ISSUER || "lariv";
const JWT_EXPIRATION_TIME = process.env.JWT_EXPIRATION_TIME || "24h";

async function CreateToken(email, id) {
  const secret = new TextEncoder().encode(JWT_SECRET);
  const payload = { email, id };
  const token = await new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setIssuer(JWT_ISSUER)
    .setExpirationTime(JWT_EXPIRATION_TIME)
    .sign(secret);
  return token;
}

async function VerifyToken(token) {
  const secret = new TextEncoder().encode(JWT_SECRET);
  const decoded = await jwtVerify(token, secret);
  return decoded.payload;
}

module.exports = { CreateToken, VerifyToken };
