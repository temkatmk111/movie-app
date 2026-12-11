"use client";

import { Camera } from "lucide-react";

import { useZxing } from "react-zxing";
import { useState } from "react";

const Scan = () => {
  const [result, setResult] = useState("");
  const { ref } = useZxing({
    onDecodeResult(result) {
      setResult(result.rawValue);
    },
  });
  return (
    <div className="w-88 px-4 md:px-8  lg:px-20  p-5. mx-auto  md:w-118 lg:w-118">
      <div className="text-[10px]">CINEMA ENTRANCE</div>
      <div className="text-[34px] font-bold">Scan. Check. Enjoy.</div>
      <div className="text-[#A1A1A1] text-[14px]">
        Scan a guest's ticket to view their booking. Staff PIN is required to
        check
      </div>
      <div className="w-full rounded-[18px] p-6 border border-[#525252]   ">
        <div className="w-full h-70 border rounded-[10px]  ">
      
          <video ref={ref} muted playsInline />
          <p>
            <span>Last result: </span>
            <span>{result}</span>
          </p>
        </div>
        <button
          type="button"
          className="flex h-12 w-full mt-5 mb-4 bg-black dark:bg-white text-white dark:text-black rounded-[10px] items-center justify-center text-[14px] gap-2"
        >
          <Camera className="w-4" /> Enable camera{" "}
        </button>
        <div className="text-[12px] text-[#A1A1A1]">
          Camera access requires HTTPS or localhost. Scan only Box Office
          tickets. The camera stops after a successful scan.
        </div>
      </div>
    </div>
  );
};

export default Scan;
