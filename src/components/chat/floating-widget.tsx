"use client";
import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { ChatWindow, type Branding } from "./chat-window";

export const siteAgent: Branding = {
  id: "agt_admissions", name: "Admissions assistant (demo)", color: "#2f4be0", logoUrl: "",
  welcome: "Hello! This demo agent has read a college brochure. Ask about fees, admissions or hostels.",
  suggestions: ["What is the B.Tech fee?", "When do applications close?", "Is there a hostel?"],
};

export function FloatingWidget({ agent = siteAgent }: { agent?: Branding }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      {open && (
        <div className="pop fixed inset-0 z-50 sm:inset-auto sm:bottom-24 sm:right-6 sm:h-[560px] sm:max-h-[calc(100dvh-7rem)] sm:w-[380px] sm:overflow-hidden sm:rounded-2xl sm:border sm:shadow-2xl">
          <ChatWindow agent={agent} onClose={() => setOpen(false)} />
        </div>
      )}
      <button onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? "Close chat" : "Open chat"}
        className={`fixed bottom-5 right-5 z-40 size-14 place-items-center rounded-full text-white shadow-xl ${open ? "hidden sm:grid" : "grid"}`} style={{ background: agent.color }}>
        <MessageCircle className="size-6" />
      </button>
    </>
  );
}
