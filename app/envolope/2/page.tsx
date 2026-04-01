"use client";

import React from 'react'    
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

function page() {
  const router = useRouter();
  return (
    <div>page2
       <button
  onClick={() => router.back()}
  className="absolute top-4 left-4 px-4 py-2 bg-red-600 text-white rounded"
>
  Back
</button>
    </div>
   
  )
}

export default page