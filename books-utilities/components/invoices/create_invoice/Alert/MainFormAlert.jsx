"use client";
import React, { useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { alert_changes } from "@/books-utilities/components/global/SVGS/AllSvgs";
import URLParse from "url-parse";

const MainFormAlert = ({ eventCurrentState, ErrorMessage }) => {
  const [showAlert, setShowAlert] = useState(false);
  const [pendingPathname, setPendingPathname] = useState(null);
  const pathname = usePathname();
  const router = useRouter();
  const basePath = '/books'

  useEffect(() => {
    let previousPath = window.location.pathname;

    const isTrackedPath = (newPath) => {
      const isChanged = newPath !== previousPath;
      if (isChanged) {
        previousPath != newPath;
        return true;
      } else {
        return false;
      }
    };

    const handleBeforeUnload = (event) => {
      if (eventCurrentState) {
        event.preventDefault();
        event.returnValue = "Are you sure you want to leave?";
      }
    };

    if (showAlert) {
      window.document.body.style.overflow = "hidden";
    } else {
      window.document.body.style.overflow = "visible";
    }

    const handlePathChange = (newPathname) => {
      if (eventCurrentState && isTrackedPath(newPathname)) {
        let completePathname;

        const parsedUrl = URLParse(newPathname, {});

        if (parsedUrl.protocol && parsedUrl.hostname) {
          completePathname = parsedUrl.href; // Already a complete URL
        } else {
          const currentOrigin = window.location.origin;
          completePathname = URLParse(newPathname, currentOrigin).href;
        }

        setPendingPathname(completePathname);

       
        const currentUrlWithBooks = `${basePath}${window.location.pathname.replace(basePath, '')}`;
        window.history.pushState(null, "", currentUrlWithBooks);


        setShowAlert(true);
      }
    };

    window.addEventListener("beforeunload", handleBeforeUnload);

    window.addEventListener("popstate", (event) => {
      if (event.state && event.state.pendingPathname) {
        handlePathChange(event.state.pendingPathname);
      }
    });

    window.addEventListener("click", (event) => {
      let target = event.target;

      while (target && target.tagName !== "A") {
        target = target.parentElement;
      }

      if (target && target.tagName === "A" && target.getAttribute("href")) {
        event.preventDefault(); // Prevent the default browser navigation

        const href = target.getAttribute("href");

        const parsedUrl = URLParse(href, window.location.origin);
        const newPathname = parsedUrl.pathname;

        handlePathChange(newPathname);
      }
    });

    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
      window.removeEventListener("popstate", (event) => {
        if (event.state && event.state.pendingPathname) {
          console.log(event.state.pendingPathname);

          handlePathChange(event.state.pendingPathname);
        }
      });

      window.removeEventListener("click", (event) => {
        if (event.target.matches("a, span, div")) {
          event.preventDefault();

          const href = event.target.getAttribute("href");

          if (href) {
            const parsedUrl = URLParse(href, window.location.origin);
            const newPathname = parsedUrl.pathname;

            handlePathChange(newPathname);
          }
        }
      });
    };
  }, [eventCurrentState, pathname, showAlert]);

  const handleStay = () => {
    setShowAlert(false);
    setPendingPathname(null);
  };

  const handleLeave = () => {
    setShowAlert(false);
    if (pendingPathname) {
      router.push(pendingPathname);
    }
  };

  return (
    <div>
      {showAlert && (
        <div
          className={` ${
            showAlert && "transi"
          } fixed top-0 left-0 w-full h-full flex justify-center bg-[#232323]  bg-opacity-80 z-50`}
        >
          <div className="bg-white flex flex-col items-center h-fit w-fit mt-[250px] px-9 py-5 rounded-2xl shadow-xl">
            <div className="flex items-center gap-4 mb-2">
              {alert_changes}
              <h4 className="text-2xl text-black font-semibold">
                Unsaved Changes!
              </h4>
            </div>
            <p className="text-md mb-2">
              If you leave this page, changes wont be saved.
            </p>
            <p className="text-md mb-3 text-[#CA024F]">
              Are you sure you want to leave?
            </p>

            <div className="flex items-center gap-5">
              <button
                className="bg-[#CA024F] text-sm transition-all duration-200  hover:shadow-lg text-white  py-2 px-4 rounded"
                onClick={handleStay}
              >
                Cancel
              </button>

              <button
                className="bg-[#008A00] text-sm transition-all duration-200 hover:shadow-lg text-white  py-2 px-4 rounded"
                onClick={handleLeave}
              >
                Yes, Leave
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MainFormAlert;