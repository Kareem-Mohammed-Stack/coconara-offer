"use server";

import { eq } from "drizzle-orm";
import { db } from "@/db";
import { entries } from "@/db/schema";

export type FormState = {
  status: "idle" | "error" | "success";
  message: string;
};

const arabicDigits = "٠١٢٣٤٥٦٧٨٩";

function toWesternDigits(value: string) {
  return value.replace(/[٠-٩]/g, (digit) => String(arabicDigits.indexOf(digit)));
}

function normalizePhone(value: string) {
  return toWesternDigits(value)
    .trim()
    .replace(/[\s\-()]/g, "");
}

function normalizeCode(value: string) {
  return toWesternDigits(value).trim().replace(/\s+/g, "").toUpperCase();
}

export async function submitEntry(
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const name = String(formData.get("name") ?? "").trim().replace(/\s+/g, " ");
  const phone = normalizePhone(String(formData.get("phone") ?? ""));
  const code = normalizeCode(String(formData.get("code") ?? ""));

  if (name.length < 2 || name.length > 80) {
    return { status: "error", message: "اكتب الاسم كامل." };
  }

  if (!/^\+?[0-9]{10,15}$/.test(phone)) {
    return { status: "error", message: "اكتب رقم موبايل صحيح." };
  }

  if (!/^[A-Z0-9]{3,32}$/.test(code)) {
    return {
      status: "error",
      message: "اكتب كود الكوبون بعد الكشط، من غير مسافات.",
    };
  }

  const existing = await db
    .select({ id: entries.id })
    .from(entries)
    .where(eq(entries.code, code))
    .limit(1);

  if (existing.length > 0) {
    return { status: "error", message: "الكود ده اتسجل قبل كده." };
  }

  try {
    await db.insert(entries).values({ name, phone, code });
  } catch (error) {
    const message = error instanceof Error ? error.message : "";
    if (message.toLowerCase().includes("duplicate") || message.includes("23505")) {
      return { status: "error", message: "الكود ده اتسجل قبل كده." };
    }

    return { status: "error", message: "حصل خطأ. حاول تاني." };
  }

  return { status: "success", message: "تم تسجيل الكود." };
}
