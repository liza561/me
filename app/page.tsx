"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

import { TypeAnimation } from "react-type-animation";

export default function LegendaryAnniversary() {

  const [opened, setOpened] = useState(false);
  const [daysTogether, setDaysTogether] = useState(0);
  const [selectedEnvelope, setSelectedEnvelope] = useState(0);
  const router = useRouter();
  const audioRef = useRef<HTMLAudioElement>(null);

  // ❤️ Set your first meeting date here
  const startDate = new Date("2023-02-14").getTime();

  // Calculate days together
  useEffect(() => {
    const now = new Date().getTime();
    const diff = now - startDate;
    setDaysTogether(Math.floor(diff / (1000 * 60 * 60 * 24)));
  }, []);

  // 🎵 music autoplay
  useEffect(() => {
    if (opened && audioRef.current) {
      audioRef.current.volume = 0.4;
      audioRef.current.play().catch(() => { });
    }
  }, [opened]);

  // 🎊 Legendary confetti explosion
  useEffect(() => {

    if (!opened) return;

    const duration = 4 * 1000;
    const end = Date.now() + duration;

  }, [opened]);

  return (

    <div className="min-h-screen flex items-center justify-center bg-yellow-50 text-white overflow-hidden relative">

      {!opened && (
        <div className="fixed inset-0 w-full h-full overflow-hidden bg-yellow-50">
          {[...Array(80)].map((_, i) => (
            <motion.div
              key={i}
              style={{ fontSize: Math.random() * 20 + 10 }}
              className="absolute text-red-700 text-xl whitespace-nowrap"
              initial={{
                y: "100vh",
                x: Math.random() * window.innerWidth,
                opacity: 0,
              }}
              animate={{
                y: "-10vh",
                opacity: 1,
              }}
              transition={{
                duration: 10,
                repeat: Infinity,
                delay: i * 0.2,
              }}
            >
              Happy Birthday!!
            </motion.div>
          ))}
        </div>
      )}

      {!opened && (
        <div className="fixed inset-0 flex flex-wrap items-center justify-center gap-10 z-50">

          {[1, 2, 3, 4].map((id) => (
            <motion.img
              key={id}
              src={`/envolope${1}.jpg`} // envolope1.jpg, envolope2.jpg...
              onClick={() => {
                router.push(`/envolope/${id}`);
              }}
              whileHover={{ scale: 1.1, rotateY: 15 }}
              whileTap={{ scale: 0.95 }}
              className="w-60 h-40 object-cover rounded-xl shadow-2xl cursor-pointer"
            />
          ))}

        </div>
      )}
    </div>
  );
}
