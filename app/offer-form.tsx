"use client";

import Image from "next/image";
import { useActionState, useEffect, useState } from "react";
import { submitEntry, type FormState } from "@/app/actions";

const facebookUrl = "https://www.facebook.com/share/1CwsPf3KHW/?mibextid=wwXIfr";

const initialState: FormState = {
  status: "idle",
  message: "",
};

export function OfferForm() {
  const [state, formAction, pending] = useActionState(submitEntry, initialState);
  const [popupOpen, setPopupOpen] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState("");
  const succeeded = state.status === "success";

  useEffect(() => {
    if (succeeded) {
      setPopupOpen(true);
    }
  }, [succeeded]);

  useEffect(() => {
    document.body.style.overflow = popupOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [popupOpen]);

  return (
    <>
      {succeeded ? (
        <div className="rounded-3xl bg-white px-5 py-8 text-center text-[#12315c] shadow-2xl sm:px-8">
          <p className="popup-title text-3xl leading-tight">تم تسجيل الكود</p>
          <p className="mt-3 text-lg leading-8">
            النتيجة هتتعلن على فيسبوك. تابع صفحة كوكونارا عشان تشوفها.
          </p>
          <a
            href={facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex h-14 w-full items-center justify-center rounded-2xl bg-[#FA1E00] text-lg font-black text-white"
          >
            تابعنا على فيسبوك
          </a>
        </div>
      ) : (
        <form
          action={formAction}
          className="rounded-3xl bg-white px-5 py-6 text-[#12315c] shadow-2xl sm:px-8 sm:py-8"
        >
          <div className="space-y-4">
            <label className="block">
              <span className="mb-2 block text-base font-extrabold">الاسم</span>
              <input
                name="name"
                type="text"
                required
                autoComplete="name"
                maxLength={80}
                placeholder="اكتب اسمك"
                value={name}
                onChange={(event) => setName(event.target.value)}
                className="h-14 w-full rounded-2xl border-2 border-[#d7e6ff] bg-[#f5f9ff] px-4 text-lg outline-none focus:border-[#025ECD]"
              />
            </label>

            <label className="block">
              <span className="mb-2 block text-base font-extrabold">رقم الموبايل</span>
              <input
                name="phone"
                type="tel"
                required
                inputMode="tel"
                autoComplete="tel"
                dir="ltr"
                placeholder="01xxxxxxxxx"
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                className="h-14 w-full rounded-2xl border-2 border-[#d7e6ff] bg-[#f5f9ff] px-4 text-left text-lg outline-none focus:border-[#025ECD]"
              />
            </label>

            <label className="block">
              <span className="mb-2 block text-base font-extrabold">كود الكوبون</span>
              <input
                name="code"
                type="text"
                required
                autoCapitalize="characters"
                autoComplete="off"
                dir="ltr"
                placeholder="الكود بعد الكشط"
                value={code}
                onChange={(event) => setCode(event.target.value)}
                className="h-14 w-full rounded-2xl border-2 border-[#d7e6ff] bg-[#f5f9ff] px-4 text-center text-lg font-bold tracking-[0.2em] outline-none focus:border-[#025ECD]"
              />
            </label>
          </div>

          {state.status === "error" ? (
            <p className="mt-4 rounded-2xl bg-[#fff1f1] px-4 py-3 text-center text-base font-bold text-[#e10600]" role="alert">
              {state.message}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={pending}
            className="mt-5 h-14 w-full rounded-2xl bg-[#e10600] text-lg font-black text-white disabled:opacity-70"
          >
            {pending ? "جارٍ التسجيل..." : "سجّل الكود"}
          </button>
        </form>
      )}

      {popupOpen ? (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-[#02183f]/75 p-4 backdrop-blur-sm sm:items-center">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="follow-title"
            className="w-full max-w-md overflow-hidden rounded-[28px] bg-white text-center text-[#12315c] shadow-2xl"
          >
            <div className="flex justify-center bg-[#025ECD] px-6 pb-2 pt-4">
              <Image
                src="/Original%20copy.jpg.jpeg"
                alt=""
                width={1080}
                height={1080}
                className="h-24 w-24"
              />
            </div>
            <div className="h-2 bg-[#FFE14A]" />
            <div className="px-6 py-7 sm:px-8">
              <h2 id="follow-title" className="popup-title text-4xl leading-tight">
                تم تسجيل الكود
              </h2>
              <p className="mt-4 text-lg leading-8">
                النتيجة هتتعلن على فيسبوك. تابع صفحة كوكونارا عشان تشوفها.
              </p>
              <a
                href={facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex h-14 w-full items-center justify-center rounded-2xl bg-[#FA1E00] text-lg font-black text-white"
              >
                تابعنا على فيسبوك
              </a>
              <button
                type="button"
                onClick={() => setPopupOpen(false)}
                className="mt-3 h-12 w-full rounded-2xl text-base font-bold text-[#025ECD]"
              >
                إغلاق
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
