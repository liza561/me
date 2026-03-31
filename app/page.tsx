"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";

import { TypeAnimation } from "react-type-animation";

export default function LegendaryAnniversary() {

  const [opened, setOpened] = useState(false);
  const [daysTogether, setDaysTogether] = useState(0);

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
      audioRef.current.play().catch(()=>{});
    }
  }, [opened]);

  // 🎊 Legendary confetti explosion
  useEffect(() => {

    if(!opened) return;

    const duration = 4 * 1000;
    const end = Date.now() + duration;

  }, [opened]);

  return (

    <div className="min-h-screen flex items-center justify-center bg-black text-white overflow-hidden relative">

      {/* ⭐ Starry Background */}
      {[...Array(60)].map((_,i)=>(
        <div
          key={i}
          className="absolute bg-white rounded-full opacity-70 animate-pulse"
          style={{
            width:2,
            height:2,
            top:Math.random()*100+"%",
            left:Math.random()*100+"%"
          }}
        />
      ))}

      {/* ❤️ Floating Hearts */}
      {[...Array(20)].map((_,i)=>(
        <motion.div
          key={i}
          className="absolute text-pink-400 text-xl"
          initial={{ y:"100vh", x:Math.random()*100+"vw", opacity:0 }}
          animate={{ y:"-10vh", opacity:1 }}
          transition={{ duration:10, repeat:Infinity, delay:i*0.4 }}
        >
          ❤️
        </motion.div>
      ))}

      {/* 💌 Envelope intro */}
      {!opened && (
        <motion.div
          initial={{ scale:0 }}
          animate={{ scale:1 }}
          className="cursor-pointer bg-white/10 backdrop-blur-xl p-12 rounded-3xl border border-white/20"
          onClick={()=>setOpened(true)}
        >
          <h1 className="text-3xl text-center">
            Happy Birthday
          </h1>
        </motion.div>
      )}

      {/* 💎 Main Content */}
      {opened && (

        <motion.div
          initial={{ opacity:0, scale:0.8 }}
          animate={{ opacity:1, scale:1 }}
          className="max-w-5xl w-full p-10 backdrop-blur-xl bg-white/10 rounded-3xl border border-white/20 shadow-2xl text-center"
        >

          <h1 className="text-5xl font-bold text-red-700 mb-6">
             Happy Birthday !!
          </h1>

          {/* Typing Love Letter */}
          <TypeAnimation
            sequence={[
              "gggg",
              2000,
              "gggg",
              2000,
              "gggg",
              2000
            ]}
            speed={50}
            repeat={Infinity}
            className="text-lg"
          />

          {/* Days Together Counter */}
          <p className="mt-6 text-xl">
            
          </p>

          {/* 🔥 3D rotating gallery */}
          <div className="mt-10 flex justify-center gap-6 flex-wrap">

            {["/images/love1.jpg","/images/love2.jpg","/images/love3.jpg","/images/love4.jpg"]
            .map((img,i)=>(
              <motion.img
                key={i}
                src={img}
                whileHover={{ rotateY:20, scale:1.1 }}
                className="w-40 h-40 object-cover rounded-xl shadow-xl"
              />
            ))}

          </div>

          {/* Timeline */}
          <div className="mt-10 text-left space-y-2">

            <p></p>
            <p></p>
            <p></p>

          </div>

          {/* Music */}
          <audio ref={audioRef} loop>
            <source src="/music/romantic.mp3" type="audio/mp3"/>
          </audio>

        </motion.div>

      )}

    </div>
  );
}
