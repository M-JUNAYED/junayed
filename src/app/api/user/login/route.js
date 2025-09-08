const bcrypt = require("bcryptjs");
const { prisma } = require("@/lib/prisma");
const { NextResponse } = require("next/server");
const { CreateToken } = require("@/utility/JWTTokenHelper");

async function POST(req) {
  try {
    const body = await req.json();
    const { email, password } = body;

    const user = await prisma.profile.findUnique({ where: { email } });
    if (!user) return NextResponse.json({ status: false, error: "User not found" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return NextResponse.json({ status: false, error: "Invalid password" });

    const token = await CreateToken(user.email, user.id);

    const expirationDate = new Date(Date.now() + 24 * 60 * 60 * 1000); // 1 day
    const cookieString = `token=${token}; HttpOnly; Secure; SameSite=Strict; Path=/; Expires=${expirationDate.toUTCString()}`;

    return NextResponse.json(
      { status: true, token },
      { status: 200, headers: { "set-cookie": cookieString } }
    );
  } catch (e) {
    return NextResponse.json({ status: false, error: e.message });
  }
}

module.exports = { POST };
