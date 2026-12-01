"use client";
import { useState } from "react";
// import ScratchText from "../components/ScratchText"; 
import MarriageCountdown from "../components/MarriageCountdown";
import Wardrobe from "../components/Wardrobe";
import Weather from "../components/Weather";
export default function LadkaSecondDetails() {
  // const [revealed, setRevealed] = useState(false);
  return (
    <div className="relative left-1/2 flex w-screen max-w-none -translate-x-1/2 flex-col items-center text-center bg-[url('/assets/ladkadetailsection_bg.webp')] bg-cover bg-no-repeat pt-20 md:pt-30">
      {/* <ScratchText onReveal={() => setRevealed(true)} />

      {revealed && (
        <div className="countdown-fade-in">
          <MarriageCountdown />
        </div>
      )} */}
      <Wardrobe />

      <Weather />
      <img
        src="/assets/bottom_img.webp"
        alt="Mata Image"
        className="relative left-1/2 block w-screen max-w-none -translate-x-1/2"
      />


      <div className="flex flex-col justify-center items-center mt-6 mb-14">
          <a
            href="https://invitearc.com/"
            target="_blank"
            rel="noopener noreferrer"
            className=" flex items-center"
          >
            {" "}
            <img
              src="/assets/logon.png"
              alt="Wedding Logo"
              className="md:w-17 w-13"
            />
          </a>

          <a
            href="https://www.instagram.com/theinvitearc/"
            target="_blank"
            rel="noopener noreferrer"
            className=" flex items-center gap-3 font-serif text-[16px] md:text-[18px] text-[#775A19] mt-2"
          >
            <img
              src="/assets/insta.png"
              alt="Instagram"
              className="object-contain h-4 w-5"
            />

            <span>Follow us on Instagram</span>
          </a>
        </div>
    </div>
  );
}
