import React, { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import { cursorStyle, cursorKeyframes } from "../../../styles/common";

export default function MainLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const updateMobile = () => setIsMobile(window.innerWidth < 768);
    updateMobile();
    window.addEventListener("resize", updateMobile);
    return () => window.removeEventListener("resize", updateMobile);
  }, []);

  useEffect(() => {
    if (sidebarOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "auto";
  }, [sidebarOpen]);

  useEffect(() => {
    const styleId = "cursor-keyframes";
    if (!document.getElementById(styleId)) {
      const styleEl = document.createElement("style");
      styleEl.id = styleId;
      styleEl.textContent = cursorKeyframes;
      document.head.appendChild(styleEl);
    }

    const cursor = document.getElementById("cursor");
    if (!cursor) return;

    const move = (event) => {
      cursor.style.top = `${event.clientY}px`;
      cursor.style.left = `${event.clientX}px`;
    };

    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);

  const mainStyle = {
    marginLeft: isMobile ? 0 : 260,
    marginTop: 64,
    padding: 32,
    minHeight: "100vh",
    backgroundColor: "#F8FAFC",
    fontFamily: "'Plus Jakarta Sans', sans-serif",
  };

  const overlayStyle = {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.4)",
    zIndex: 90,
  };

  const containerStyle = {
    minHeight: "100vh",
    backgroundColor: "#F8FAFC",
  };

  return (
    <div style={containerStyle}>
      <Sidebar open={sidebarOpen} isMobile={isMobile} onToggle={() => setSidebarOpen((s) => !s)} />
      <Navbar onMenuToggle={() => setSidebarOpen((s) => !s)} isMobile={isMobile} />

      {isMobile && sidebarOpen && <div style={overlayStyle} onClick={() => setSidebarOpen(false)} />}

      <main style={mainStyle}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>

      <div id="cursor" style={cursorStyle} />
    </div>
  );
}
