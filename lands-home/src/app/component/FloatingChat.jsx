"use client";

import React, { useState } from "react";
import Chat from "../../../public/image/Chat.svg";

export default function FloatingChat() {
  const [showChat, setShowChat] = useState(false);

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setShowChat(!showChat)}
        className="fixed bottom-10 right-10 z-50 bg-gradient-to-r from-[#004449] to-[#00af86] text-white px-7 py-3 rounded-full flex items-center gap-2 shadow-lg hover:scale-105 transition"
      >
        <img src={Chat.src} alt="Chat" className="w-5 h-5" />
        AI Insights
      </button>

      {/* Chatbot Popup */}
      {showChat && (
        <div className="fixed bottom-24 right-10 w-110 h-140 bg-gradient-to-b from-[#004347] via-[#004347] to-[#b9dfee] rounded-lg shadow-2xl border border-gray-200 flex flex-col z-50">
          {/* Header */}
          <div className="bg-gradient-to-r from-[#004449] to-[#00af86] text-white p-3 rounded-t-lg flex justify-between items-center">
            <span className="font-semibold">AI Chatbot</span>
            <button
              onClick={() => setShowChat(false)}
              className="text-white font-bold"
            >
              ✕
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 p-3 overflow-y-auto text-sm">
            <div className="mb-2 flex items-start gap-2">
              {/* Bot Image */}
              <img
                src="/image/profile.svg" // <-- replace with your bot image path
                alt="Bot"
                className="w-8 h-8 rounded-full"
              />

              {/* Message Bubble */}
              <div className="bg-white text-black px-3 py-2 rounded-lg max-w-[75%]">
                Hi 👋 How can I help you today?
              </div>
            </div>
          </div>

          {/* Input Area */}
          {/* Input Area */}
          <div className="p-2 border-t bg-white flex gap-2">
            <input
              type="text"
              placeholder="Type a message..."
              className="flex-1 px-3 py-2 border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-[#00af86]"
            />
            <button className="bg-gradient-to-r from-[#004449] to-[#2eb670] px-2 py-1 rounded-full hover:bg-[#009d75] flex items-center justify-center">
              <img src="/image/logout.svg" alt="Send" className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
