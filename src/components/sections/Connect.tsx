"use client";

import * as React from "react";
import { useAnimate } from "framer-motion";
import { Instagram, Mail } from "lucide-react";
import { Button } from "../ui/button";
import { HighlighterItem, HighlightGroup } from "../ui/highlighter";

export function Connect() {
  const [scope, animate] = useAnimate();

  React.useEffect(() => {
    animate(
      [
        ["#pointer", { left: 200, top: 60 }, { duration: 0 }],
        ["#javascript", { opacity: 1 }, { duration: 0.3 }],
        [
          "#pointer",
          { left: 50, top: 102 },
          { at: "+0.5", duration: 0.5, ease: "easeInOut" },
        ],
        ["#javascript", { opacity: 0.4 }, { at: "-0.3", duration: 0.1 }],
        ["#react-js", { opacity: 1 }, { duration: 0.3 }],
        [
          "#pointer",
          { left: 224, top: 170 },
          { at: "+0.5", duration: 0.5, ease: "easeInOut" },
        ],
        ["#react-js", { opacity: 0.4 }, { at: "-0.3", duration: 0.1 }],
        ["#typescript", { opacity: 1 }, { duration: 0.3 }],
        [
          "#pointer",
          { left: 88, top: 198 },
          { at: "+0.5", duration: 0.5, ease: "easeInOut" },
        ],
        ["#typescript", { opacity: 0.4 }, { at: "-0.3", duration: 0.1 }],
        ["#next-js", { opacity: 1 }, { duration: 0.3 }],
        [
          "#pointer",
          { left: 200, top: 60 },
          { at: "+0.5", duration: 0.5, ease: "easeInOut" },
        ],
        ["#next-js", { opacity: 0.5 }, { at: "-0.3", duration: 0.1 }],
      ],
      {
        repeat: Number.POSITIVE_INFINITY,
      },
    );
  }, [animate]);

  const handleContactClick = () => {
    const contact = document.getElementById('contact');
    if (contact) {
      const navbarHeight = 64;
      const elementPosition = contact.offsetTop - navbarHeight;
      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="relative mx-auto mb-10 mt-2 max-w-5xl px-4 sm:px-6">
      <HighlightGroup className="group h-full">
        <div className="group/item h-full md:col-span-6 lg:col-span-12">
          <HighlighterItem className="rounded-3xl p-2 sm:p-6">
            <div className="relative z-20 h-full overflow-hidden rounded-3xl border border-slate-200 bg-black dark:border-slate-800">
              <div className="flex justify-center">
                <div className="flex h-full flex-col justify-center gap-4 sm:gap-10 p-2 sm:p-4 md:h-[300px] md:flex-row">
                  <div className="relative mx-auto h-[200px] w-[250px] sm:h-[270px] sm:w-[300px] md:h-[270px] md:w-[300px]" ref={scope}>
                    <div id="next-js" className="absolute bottom-8 sm:bottom-12 left-10 sm:left-14 rounded-3xl border border-slate-400 bg-slate-800 px-1 sm:px-2 py-1 sm:py-1.5 text-[10px] sm:text-xs opacity-50">
                      AI ChatBot
                    </div>
                    <div id="react-js" className="absolute left-1 sm:left-2 top-14 sm:top-20 rounded-3xl border border-slate-400 bg-slate-800 px-1 sm:px-2 py-1 sm:py-1.5 text-[10px] sm:text-xs opacity-50">
                      AI Voice assistant
                    </div>
                    <div id="typescript" className="absolute bottom-14 sm:bottom-20 right-1 rounded-3xl border border-slate-400 bg-slate-800 px-1 sm:px-2 py-1 sm:py-1.5 text-[10px] sm:text-xs opacity-50">
                      Business Automation
                    </div>
                    <div id="javascript" className="absolute right-6 sm:right-12 top-6 sm:top-10 rounded-3xl border border-slate-400 bg-slate-800 px-1 sm:px-2 py-1 sm:py-1.5 text-[10px] sm:text-xs opacity-50">
                      AI Powerd Solutions
                    </div>

                    <div id="pointer" className="absolute scale-75 sm:scale-100">
                      <svg
                        width="16.8"
                        height="18.2"
                        viewBox="0 0 12 13"
                        className="fill-red-500"
                        stroke="white"
                        strokeWidth="1"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          fillRule="evenodd"
                          clipRule="evenodd"
                          d="M12 5.50676L0 0L2.83818 13L6.30623 7.86537L12 5.50676V5.50676Z"
                        />
                      </svg>
                      <span className="relative -top-1 left-3 rounded-3xl bg-red-500 px-1 sm:px-2 py-0.5 sm:py-1 text-[10px] sm:text-xs text-white whitespace-nowrap">
                        Madhwa Infotech
                      </span>
                    </div>
                  </div>

                  <div className="-mt-16 sm:-mt-20 flex h-full flex-col justify-center p-2 md:-mt-4 md:ml-10 md:w-[400px]">
                    <div className="flex w-full flex-col items-center text-center">
  <h3 className="mt-4 sm:mt-6 pb-1 font-bold">
    <span className="text-xl sm:text-2xl md:text-4xl">
      Any questions about our services?
    </span>
  </h3>
</div>
                    <p className="mb-3 sm:mb-4 text-center text-xs sm:text-base text-slate-400">
                      Feel free to reach out to us!
                    </p>
                    <div className="flex flex-wrap justify-center gap-2">
                      <Button onClick={handleContactClick} className="h-8 sm:h-10 text-xs sm:text-base bg-gradient-to-r from-purple-900 to-fuchsia-600 hover:from-purple-800 hover:to-fuchsia-500">
                        Contact Us
                      </Button>
                      <a
                        href="mailto:contact@madhwainfotech.in"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-md border border-slate-800 bg-black text-white transition-colors hover:bg-slate-800"
                      >
                        <Mail className="h-3 w-3 sm:h-4 sm:w-4" />
                      </a>
                      <a
                        href="https://www.instagram.com/madhwainfotech/?utm_source=ig_web_button_share_sheet"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-md border border-slate-800 bg-black text-white transition-colors hover:bg-slate-800"
                      >
                        <Instagram className="h-3 w-3 sm:h-4 sm:w-4" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </HighlighterItem>
        </div>
      </HighlightGroup>
    </section>
  );
}