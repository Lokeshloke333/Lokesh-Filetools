"use client";

import React, { useState, useEffect, useRef } from "react";
import { X, Search, ChevronUp, ChevronDown } from "lucide-react";

interface FindDialogProps {
  onClose: () => void;
  editorRef: React.RefObject<HTMLTextAreaElement | null>;
  content: string;
}

export function FindDialog({ onClose, editorRef, content }: FindDialogProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [matchCount, setMatchCount] = useState(0);
  const [currentMatch, setCurrentMatch] = useState(0);
  const [matches, setMatches] = useState<number[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Focus input on mount
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!searchTerm) {
      setMatches([]);
      setMatchCount(0);
      setCurrentMatch(0);
      return;
    }

    const lowerContent = content.toLowerCase();
    const lowerTerm = searchTerm.toLowerCase();
    const newMatches: number[] = [];
    let index = lowerContent.indexOf(lowerTerm);
    
    while (index !== -1) {
      newMatches.push(index);
      index = lowerContent.indexOf(lowerTerm, index + 1);
    }
    
    setMatches(newMatches);
    setMatchCount(newMatches.length);
    if (newMatches.length > 0) {
      setCurrentMatch(1);
      highlightMatch(newMatches[0], lowerTerm.length);
    } else {
      setCurrentMatch(0);
    }
  }, [searchTerm, content]);

  const highlightMatch = (startIndex: number, length: number) => {
    if (!editorRef.current) return;
    const textarea = editorRef.current;
    
    // Set selection
    textarea.focus();
    textarea.setSelectionRange(startIndex, startIndex + length);
    
    // Scroll to view (rough approximation for textarea)
    const lineHeight = parseInt(getComputedStyle(textarea).lineHeight || "20");
    const textBefore = content.substring(0, startIndex);
    const linesBefore = (textBefore.match(/\n/g) || []).length;
    textarea.scrollTop = linesBefore * lineHeight - (textarea.clientHeight / 2);
  };

  const handleNext = () => {
    if (matches.length === 0) return;
    const nextIdx = currentMatch >= matchCount ? 1 : currentMatch + 1;
    setCurrentMatch(nextIdx);
    highlightMatch(matches[nextIdx - 1], searchTerm.length);
  };

  const handlePrev = () => {
    if (matches.length === 0) return;
    const prevIdx = currentMatch <= 1 ? matchCount : currentMatch - 1;
    setCurrentMatch(prevIdx);
    highlightMatch(matches[prevIdx - 1], searchTerm.length);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") onClose();
    if (e.key === "Enter") {
      e.preventDefault();
      if (e.shiftKey) handlePrev();
      else handleNext();
    }
  };

  return (
    <div className="absolute top-4 right-6 bg-white border border-slate-300 shadow-xl rounded-lg p-2 w-80 flex items-center gap-2 z-50 animate-in slide-in-from-top-2 duration-200">
      <div className="relative flex-1 flex items-center">
        <Search className="w-4 h-4 text-slate-400 absolute left-2" />
        <input
          ref={inputRef}
          type="text"
          placeholder="Find..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          onKeyDown={handleKeyDown}
          className="w-full pl-8 pr-16 py-1.5 text-sm border border-slate-200 rounded outline-none focus:border-blue-500"
        />
        {searchTerm && (
          <span className="absolute right-2 text-xs text-slate-400">
            {matchCount > 0 ? `${currentMatch}/${matchCount}` : "0/0"}
          </span>
        )}
      </div>
      
      <div className="flex items-center gap-1">
        <button 
          onClick={handlePrev}
          disabled={matchCount === 0}
          className="p-1 rounded hover:bg-slate-100 disabled:opacity-30"
          title="Previous (Shift+Enter)"
        >
          <ChevronUp className="w-4 h-4" />
        </button>
        <button 
          onClick={handleNext}
          disabled={matchCount === 0}
          className="p-1 rounded hover:bg-slate-100 disabled:opacity-30"
          title="Next (Enter)"
        >
          <ChevronDown className="w-4 h-4" />
        </button>
        <div className="w-px h-4 bg-slate-200 mx-1" />
        <button 
          onClick={onClose}
          className="p-1 rounded hover:bg-slate-100 text-slate-500 hover:text-slate-800"
          title="Close (Esc)"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
