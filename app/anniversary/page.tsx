"use client";

import { useEffect, useState } from "react";

export default function AnniversaryPage() {

  // Set your anniversary date here
  const anniversaryDate = new Date("2026-02-14").getTime();

  const [timeLeft, setTimeLeft] = useState<number>(0);

  useEffect(() => {

    const timer = setInterval(() => {

      const now = new Date().getTime();
      const distance = anniversaryDate - now;

      setTimeLeft(distance);

    }, 1000);

    return () => clearInterval(timer);

  }, []);

  const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
  const hours = Math.floor((timeLeft / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((timeLeft / (1000 * 60)) % 60);
  const seconds = Math.floor((timeLeft / 1000) % 60);

  return (

    <div className="min-h-screen flex flex-col items-center justify-center bg-linear-to-br from-pink-100 to-rose-200 p-6">

      <div className="bg-white shadow-xl rounded-2xl p-10 text-center max-w-xl">

        <h1 className="text-4xl font-bold text-rose-500 mb-4">
          ❤️ Happy Birthday ❤️
        </h1>
      </div>

    </div>
  );
}
