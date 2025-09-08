const bcrypt = require("bcryptjs");
const { PrismaClient } = require("@prisma/client");
const { NextResponse } = require("next/server");

const prisma = new PrismaClient();

async function POST(req) {
  try {
    const { firstName, lastName, age, mobile, img, email, password } = await req.json();

    // Check duplicate email
    const existingUser = await prisma.profile.findUnique({ where: { email } });
    if (existingUser) {
      return NextResponse.json({ status: false, error: "Email already exists" });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const result = await prisma.profile.create({
      data: { firstName, lastName, age, mobile, img, email, password: hashedPassword },
    });

    return NextResponse.json({ status: true, data: result });
  } catch (e) {
    return NextResponse.json({ status: false, error: e.message });
  }
}

module.exports = { POST };
