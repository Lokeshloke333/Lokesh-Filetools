import React, { useState, useEffect, useRef } from "react";
import { MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface AssistantLauncherProps {
  isOpen: boolean;
  hasOpened?: boolean;
  onClick: () => void;
}

const MESSAGES = [
  "Hi, How may I assist you today?",
  "Need help finding a file tool?",
  "Looking for a quick file converter?",
  "I can help you find the right tool.",
  "What would you like to do with your file?"
];

export function AssistantLauncher({ isOpen, hasOpened, onClick }: AssistantLauncherProps) {
  const [currentMessage, setCurrentMessage] = useState<string>(MESSAGES[0]);
  const [isTeaserVisible, setIsTeaserVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const teaserCount = useRef(0);

  useEffect(() => {
    // If the chatbot is currently open or has been opened in this session, don't show the teaser
    if (isOpen || hasOpened) {
      setIsTeaserVisible(false);
      return;
    }

    let timeoutId: NodeJS.Timeout;

    if (isTeaserVisible) {
      if (!isHovered) {
        // Hide after 10 seconds if not hovered
        timeoutId = setTimeout(() => {
          setIsTeaserVisible(false);
          teaserCount.current += 1;
        }, 10000);
      }
    } else {
      // If hidden, schedule next showing (limit to MESSAGES.length times)
      if (teaserCount.current < MESSAGES.length) {
        const delay = teaserCount.current === 0 ? 2500 : 25000; // 2.5s initial, 25s between
        timeoutId = setTimeout(() => {
          const messageIndex = teaserCount.current % MESSAGES.length;
          setCurrentMessage(MESSAGES[messageIndex]);
          setIsTeaserVisible(true);
        }, delay);
      }
    }

    return () => clearTimeout(timeoutId);
  }, [isOpen, hasOpened, isTeaserVisible, isHovered]);

  return (
    <div className="fixed bottom-6 right-6 z-[60] flex flex-col items-end animate-float-icon pointer-events-none">
      <div 
        className={cn(
          "absolute transition-all duration-500 ease-out origin-bottom-right pointer-events-auto",
          "bottom-[100%] right-0 mb-2", 
          isTeaserVisible ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-4 scale-95 pointer-events-none"
        )}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div 
          onClick={onClick}
          className="relative bg-white text-slate-800 text-[14px] md:text-[15px] font-medium px-5 py-3.5 rounded-[16px] shadow-[0_8px_30px_rgba(15,23,42,0.16)] border border-indigo-100/60 cursor-pointer hover:shadow-[0_12px_35px_rgba(15,23,42,0.2)] hover:-translate-y-0.5 transition-all w-max max-w-[260px] md:max-w-[320px]"
          role="button"
          tabIndex={0}
        >
          {currentMessage}
          <div className="absolute -bottom-[8px] right-6 w-4 h-4 bg-white border-b border-r border-indigo-100/60 transform rotate-45 rounded-[3px]"></div>
        </div>
      </div>

      <button
        onClick={onClick}
        className={cn(
          "flex items-center justify-center transition-all duration-300 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 rounded-full",
          "w-[72px] h-[72px] md:w-[84px] md:h-[84px]",
          isOpen ? "opacity-0 pointer-events-none scale-90" : "opacity-100 scale-100 pointer-events-auto"
        )}
        aria-label="Open Fileinator Assistant"
        aria-expanded={isOpen}
        data-assistant-launcher="true"
      >
        <img 
          src="/cat-chatbot.png"
          alt="Fileinator Assistant"
          className="w-full h-full object-contain drop-shadow-[0_8px_16px_rgba(79,70,229,0.35)] hover:drop-shadow-[0_12px_24px_rgba(79,70,229,0.5)] transition-all duration-300"
        />
      </button>
    </div>
  );
}
