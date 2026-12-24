import { promises as fs } from "fs";
import path from "path";
import { NextResponse } from "next/server";

const DATA_DIR = path.join(process.cwd(), "data");
const UPLOAD_DIR = path.join(DATA_DIR, "uploads");
const ENQUIRIES_FILE = path.join(DATA_DIR, "enquiries.json");

async function ensureDirs() {
  await fs.mkdir(UPLOAD_DIR, { recursive: true });
}

async function readEnquiries(): Promise<unknown[]> {
  try {
    return JSON.parse(await fs.readFile(ENQUIRIES_FILE, "utf-8"));
  } catch {
    return [];
  }
}

export async function POST(request: Request) {
  try {
    await ensureDirs();
    const form = await request.formData();

    const name = String(form.get("name") ?? "").trim();
    const phone = String(form.get("phone") ?? "").trim();
    const location = String(form.get("location") ?? "").trim();
    const service = String(form.get("service") ?? "").trim();
    const projectType = String(form.get("projectType") ?? "").trim();
    const requirements = String(form.get("requirements") ?? "").trim();

    if (name.length < 2) {
      return NextResponse.json({ ok: false, error: "Invalid name" }, { status: 400 });
    }
    const digits = phone.replace(/\D/g, "");
    if (!(digits.length === 10 || (digits.length === 12 && digits.startsWith("91")))) {
      return NextResponse.json({ ok: false, error: "Invalid phone" }, { status: 400 });
    }
    if (!location || !service || !projectType) {
      return NextResponse.json({ ok: false, error: "Missing required fields" }, { status: 400 });
    }

    // Optional photo upload
    let photoFile: string | null = null;
    const photo = form.get("photo");
    if (photo && typeof photo === "object" && "arrayBuffer" in photo && photo.size > 0) {
      const MAX = 10 * 1024 * 1024;
      if (photo.size > MAX) {
        return NextResponse.json({ ok: false, error: "Photo too large" }, { status: 400 });
      }
      const ext = (photo.name.split(".").pop() ?? "jpg").toLowerCase().replace(/[^a-z0-9]/g, "");
      const safeExt = ["jpg", "jpeg", "png", "webp"].includes(ext) ? ext : "jpg";
      const fileName = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${safeExt}`;
      const buffer = Buffer.from(await photo.arrayBuffer());
      await fs.writeFile(path.join(UPLOAD_DIR, fileName), buffer);
      photoFile = fileName;
    }

    const enquiry = {
      id: `ENQ-${Date.now()}`,
      receivedAt: new Date().toISOString(),
      name,
      phone,
      location,
      service,
      projectType,
      requirements,
      photo: photoFile,
    };

    const list = await readEnquiries();
    list.push(enquiry);
    await fs.writeFile(ENQUIRIES_FILE, JSON.stringify(list, null, 2), "utf-8");

    console.log("[enquiry] received:", enquiry.id, name, service, projectType);

    return NextResponse.json({ ok: true, id: enquiry.id });
  } catch (err) {
    console.error("[enquiry] error:", err);
    return NextResponse.json(
      { ok: false, error: "Server error while saving enquiry" },
      { status: 500 }
    );
  }
}
