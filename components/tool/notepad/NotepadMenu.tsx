"use client";

import React, { useState, useRef, useEffect } from "react";
import { ChevronDown, Check } from "lucide-react";

interface NotepadMenuProps {
  onAction: (action: string) => void;
  onSave: () => void;
  onPrint: () => void;
  onFind: () => void;
  onToggleWrap: () => void;
  wordWrap: boolean;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onResetZoom: () => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
  onInsert: (type: "date" | "time" | "datetime" | "line") => void;
}

export function NotepadMenu({
  onAction, onSave, onPrint, onFind,
  onToggleWrap, wordWrap,
  onZoomIn, onZoomOut, onResetZoom,
  isFullscreen, onToggleFullscreen,
  onInsert
}: NotepadMenuProps) {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setActiveMenu(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleMenuClick = (menu: string) => {
    setActiveMenu(activeMenu === menu ? null : menu);
  };

  const handleItemClick = (action: () => void) => {
    action();
    setActiveMenu(null);
  };

  type MenuItem = {
    label?: string;
    shortcut?: string;
    action?: () => void;
    icon?: React.ReactNode;
    divider?: boolean;
  };

  const menuItems: Record<string, MenuItem[]> = {
    File: [
      { label: "New", shortcut: "Ctrl+N", action: () => onAction("new") },
      { label: "Open...", shortcut: "Ctrl+O", action: () => document.getElementById("notepad-file-input")?.click() },
      { divider: true },
      { label: "Save As...", shortcut: "Ctrl+S", action: onSave },
      { divider: true },
      { label: "Print...", shortcut: "Ctrl+P", action: onPrint },
    ],
    Edit: [
      { label: "Undo", shortcut: "Ctrl+Z", action: () => onAction("undo") },
      { label: "Redo", shortcut: "Ctrl+Y", action: () => onAction("redo") },
      { divider: true },
      { label: "Cut", shortcut: "Ctrl+X", action: () => onAction("cut") },
      { label: "Copy", shortcut: "Ctrl+C", action: () => onAction("copy") },
      { label: "Paste", shortcut: "Ctrl+V", action: () => onAction("paste") },
      { divider: true },
      { label: "Find...", shortcut: "Ctrl+F", action: onFind },
      { divider: true },
      { label: "Select All", shortcut: "Ctrl+A", action: () => onAction("select-all") },
    ],
    Insert: [
      { label: "Time", action: () => onInsert("time") },
      { label: "Date", action: () => onInsert("date") },
      { label: "Time and Date", action: () => onInsert("datetime") },
      { divider: true },
      { label: "Horizontal Line", action: () => onInsert("line") },
    ],
    View: [
      { label: "Zoom In", shortcut: "Ctrl++", action: onZoomIn },
      { label: "Zoom Out", shortcut: "Ctrl+-", action: onZoomOut },
      { label: "Restore Default Zoom", action: onResetZoom },
      { divider: true },
      { 
        label: "Word Wrap", 
        action: onToggleWrap, 
        icon: wordWrap ? <Check className="w-3.5 h-3.5 mr-2 inline-block" /> : <span className="w-5 inline-block" /> 
      },
      { divider: true },
      { label: isFullscreen ? "Exit Fullscreen" : "Fullscreen", shortcut: "F11", action: onToggleFullscreen },
    ]
  };

  return (
    <div className="flex items-center px-2 py-1 bg-slate-50 border-b border-slate-200 text-sm" ref={menuRef}>
      {Object.entries(menuItems).map(([menuName, items]) => (
        <div key={menuName} className="relative">
          <button
            onClick={() => handleMenuClick(menuName)}
            className={`px-3 py-1.5 rounded-md hover:bg-slate-200 transition-colors ${activeMenu === menuName ? "bg-slate-200" : ""}`}
          >
            {menuName}
          </button>
          
          {activeMenu === menuName && (
            <div className="absolute top-full left-0 mt-1 w-56 bg-white border border-slate-200 rounded-lg shadow-lg py-1 z-50 animate-in fade-in zoom-in-95 duration-100">
              {items.map((item, idx) => 
                item.divider ? (
                  <div key={idx} className="h-px bg-slate-200 my-1" />
                ) : (
                  <button
                    key={idx}
                    onClick={() => handleItemClick(item.action as () => void)}
                    className="w-full text-left px-4 py-1.5 hover:bg-blue-50 hover:text-blue-600 flex items-center justify-between group"
                  >
                    <span className="flex items-center">
                      {item.icon}
                      {item.label}
                    </span>
                    {item.shortcut && (
                      <span className="text-xs text-slate-400 group-hover:text-blue-400">{item.shortcut}</span>
                    )}
                  </button>
                )
              )}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
