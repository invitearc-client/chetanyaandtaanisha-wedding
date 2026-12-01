"use client";
import { useState } from "react";
// import ScratchText from "../components/ScratchText";
// import MarriageCountdown from "../components/MarriageCountdown";
export default function Events() {
  // const [revealed, setRevealed] = useState(false);
  return (
    <>
      <div className="mt-12 lg:mt-20 flex flex-col justify-center items-center">
        <p className="text-[#F6F0E4] font-cormorant-garamond md:text-2xl text-[17px] mb-6 md:mb-10">
          It would be our privilege to have you with us on this joyous occasion as follows
        </p>
        {/* <ScratchText onReveal={() => setRevealed(true)} />

        {revealed && (
          <div className="countdown-fade-in">
            <MarriageCountdown />
          </div>
        )} */}
      </div>
      <div
        id="itinerary"
        className="flex w-full min-w-0 scroll-mt-6 flex-col justify-center mt-10 lg:mt-40 items-center  md:relative md:left-1/2 lg:w-[calc(90vw-3rem)] 3xl:w-[calc(75vw-3rem)] md:max-w-none md:-translate-x-1/2"
      >
        {/* <p className="md:text-4xl text-[24px] text-[#F6F0E4] parisienne-regular">
          On the following events
        </p> */}

        <div className="grid w-full min-w-0 lg:grid-cols-3 md:grid-cols-2 grid-cols-1 lg:gap-12 gap-12 md:gap-8 pt-10 md:px-10">
          {/* Mata ki Chowki */}
          <div className="relative w-full min-h-119 md:min-h-119 lg:min-h-129 flex flex-col bg-[url('/assets/event_bg.webp')] rounded-2xl px-5  md:px-8 bg-no-repeat bg-center bg-[length:100%_100%] justify-center items-center text-center">
            <img
              src="/assets/mata_img.png"
              alt="Mata Image"
              className="w-[60px] shrink-0 mt-10"
            />

            <h2 className="text-[#775A19] jacques-francois-regular text-[26px] md:text-[25px] lg:text-[30px] mt-2">
              Mata Ki Chowki
            </h2>

            <p className="text-[#775A19] jacques-francois-regular text-[18px] md:text-[17px] lg:text-xl mt-1">
              26th January 2027
            </p>

            <p className="text-[#775A19] font-cormorant-garamond text-[16px]">
              10:00 AM onwards
            </p>

            <img
              src="/assets/element4.png"
              alt="Decorative Element"
              className="w-[140px] md:w-[180px] py-3 shrink-0"
            />

            <p className="text-[#775A19] jacques-francois-regular text-sm md:text-sm lg:text-base px-4 md:px-0 leading-5 max-w-[650px]">
              Join us for an afternoon of prayers, bhajan & dance, as we seek
              divine blessings of Mata Rani to commence the Wedding Celebrations
              of Chetanya & Taanisha.
            </p>

            <div className="w-[200px] border-b border-[#E8D1AF] my-3" />

            <p className="text-[#775A19] jacques-francois-regular text-sm  md:text-[13px] lg:text-[15px] mt-2">
              VENUE
            </p>

            <p className="text-[#775A19] jacques-francois-regular text-xl md:text-[18px] lg:text-xl mt-1">
              GNH Conventions
            </p>

            <p className="text-[#775A19] jacques-francois-regular text-sm md:text-[13px] lg:text-base mt-1">
              Sohna Road, Gurugram
            </p>

            <a
              href="https://maps.app.goo.gl/nnpDWWuXd3ug8m6F7"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 text-[#775A19] jacques-francois-regular text-sm"
            >
              View Location
            </a>
          </div>

         

         
        
          {/* Din Shagna Da */}

          <div className="relative w-full min-h-145 md:min-h-190 lg:min-h-190 3xl:min-h-145  flex flex-col bg-[url('/assets/event_bg.webp')] rounded-2xl px-5  md:px-8 bg-no-repeat bg-center bg-[length:100%_100%] justify-center items-center text-center">
            <img
              src="/assets/din.png"
              alt="Mata Image"
              className="w-[60px] shrink-0 mt-15"
            />

            <h2 className="text-[#775A19] jacques-francois-regular text-[26px] md:text-[25px] lg:text-[25px] mt-2">
              Din Shagna Da
            </h2>
            <h2 className="text-[#775A19] jacques-francois-regular text-[14px] md:text-[16px] lg:text-[17px]">
              Shaadi
            </h2>
            <p className="text-[#775A19] jacques-francois-regular text-[18px] md:text-[17px] lg:text-xl mt-1">
              2nd Feb 2027
            </p>

            <img
              src="/assets/element4.png"
              alt="Decorative Element"
              className="w-[140px] md:w-[180px] py-3 shrink-0"
            />
            <p className="text-[#775A19] jacques-francois-regular text-sm md:text-sm lg:text-base px-4 md:px-0 mb-4 leading-5 max-w-[650px]">
              The day we've been waiting for! Come celebrate as we exchange our
              vows, honour traditions, and begin our forever.
            </p>
            <div className="w-full flex flex-col gap-2 px-11">
              {/* <div className="flex justify-between items-center bg-[#FFF0D9] border border-[#E8C99E] rounded-md px-3 py-1.5">
                <div className="flex flex-col items-start text-left">
                  <h3 className="font-cormorant-garamond text-[#805719] text-[14px] md:text-[15px] leading-tight">
                    Breakfast
                  </h3>
                  <p className="font-cormorant-garamond text-[#A17A3F] text-[12px] md:text-[13px] leading-tight">
                    The Haveli Verandah
                  </p>
                </div>
                <p className=" jacques-francois-regular text-[#805719] text-[14px] ">
                  8:00 AM
                </p>
              </div> */}

              <div className="flex justify-between items-center bg-[#FFF0D9] border border-[#E8C99E] rounded-md px-3 py-1.5">
                <div className="flex flex-col items-start text-left">
                  <h3 className="font-cormorant-garamond text-[#805719] text-[14px] md:text-[15px] leading-tight">
                    Sehra Bandi and Baraat
                  </h3>
                  <p className="font-cormorant-garamond text-[#A17A3F] text-[12px] md:text-[13px] leading-tight">
                    Krishna Mandir
                  </p>
                </div>
                <p className="font-cormorant-garamond text-[15px] text-[#805719]">
                  10:00 AM
                </p>
              </div>

              {/* <div className="flex justify-between items-center bg-[#FFF0D9] border border-[#E8C99E] rounded-md px-3 py-1.5">
                <div className="flex flex-col items-start text-left">
                  <h3 className="font-cormorant-garamond text-[#805719] text-[14px] md:text-[15px] leading-tight">
                    Wedding
                  </h3>
                  <p className="font-cormorant-garamond text-[#A17A3F] text-[12px] md:text-[13px] leading-tight">
                    Maharani Bagh
                  </p>
                </div>
                <p className="jacques-francois-regular text-[#805719] text-[14px]">
                  12:00 PM
                </p>
              </div> */}

              <div className="flex justify-between items-center bg-[#FFF0D9] border border-[#E8C99E] rounded-md px-3 py-1.5">
                <div className="flex flex-col items-start text-left">
                  <h3 className="font-cormorant-garamond text-[#805719] text-[14px] md:text-[15px] leading-tight">
                    Phere
                  </h3>
                  <p className="font-cormorant-garamond text-[#A17A3F] text-[12px] md:text-[13px] leading-tight">
                    Baori
                  </p>
                </div>
                <p className="font-cormorant-garamond text-[15px] text-[#805719]">
                  3:00 PM
                </p>
              </div>
            </div>

            {/* <p className="text-[#775A19] jacques-francois-regular text-sm  md:text-[13px] lg:text-[15px] mt-2">
            CHOWKI VENUE
          </p> */}

            <p className="text-[#775A19] jacques-francois-regular text-sm md:text-[18px] lg:text-xl mt-1">
              Umaid Palace
            </p>

            <p className="text-[#775A19] jacques-francois-regular text-sm md:text-[13px] lg:text-base mt-1">
              Jaipur-Agra National Highway <br />
              Dausa, Rajasthan
            </p>
            <a
              href="https://maps.app.goo.gl/Tc7AAZ35P2cVEn6y6"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 text-[#775A19] jacques-francois-regular text-sm"
            >
              View Location
            </a>
          </div>

          

    


          
        </div>
      </div>
    </>
  );
}
