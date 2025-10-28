import { getPool } from "@/lib/db";
import { NextResponse } from "next/server";

export const GET = async () => {
  try {
    const pool = getPool();
    const [rows] = await pool.query(
      "SELECT id, name, address, city, state, contact, image, email_id FROM schools ORDER BY id DESC"
    );
    return NextResponse.json(rows, { status: 200 });
  } catch (err) {
    console.error("DB GET error:", err);
    return NextResponse.json({ error: "Failed to fetch" }, { status: 500 });
  }
};

export const POST = async (req) => {
  try {
    const body = await req.json();

    const { name, address, city, state, contact, image, email_id } = body;
    if (!name || !address || !city || !state || !contact || !email_id) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const pool = getPool();
    const sql = `
      INSERT INTO schools (name, address, city, state, contact, image, email_id)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `;
    const values = [
      name,
      address,
      city,
      state,
      String(contact),
      image || null,
      email_id,
    ];

    const [result] = await pool.execute(sql, values);

    return NextResponse.json({ id: result.insertId }, { status: 201 });
  } catch (err) {
    console.error("DB POST error:", err);
    return NextResponse.json({ error: "Failed to create" }, { status: 500 });
  }
};
