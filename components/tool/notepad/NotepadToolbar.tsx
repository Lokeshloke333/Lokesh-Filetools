"use client";

import React from "react";
import { 
  FilePlus, FolderOpen, Save, Printer, 
  Scissors, Copy, ClipboardPaste, 
  Undo2, Redo2, Search, Maximize, Minimize 
} from "lucide-react";

interface NotepadToolbarProps {
  fontFamily: string;
  setFontFamily: (font: string) => void;
  fontSize: number;
  setFontSize: (size: number) => void;
  onAction: (action: string) => void;
  onSave: () => void;
  onPrint: () => void;
  onFind: () => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
  isSaved: boolean;
}

const FONTS = ["Arial", "Georgia", "Times New Roman", "Courier New", "Verdana", "system-ui"];
const SIZES = [12, 14, 16, 18, 20, 24, 28, 32];

export function NotepadToolbar({
  fontFamily, setFontFamily,
  fontSize, setFontSize,
  onAction, onSave, onPrint, onFind,
  isFullscreen, onToggleFullscreen,
  isSaved
}: NotepadToolbarProps) {
  
  const IconButton = ({ icon: Icon, onClick, title, disabled = false }: { icon: any, onClick: () => void, title: string, disabled?: boolean }) => (
    <button 
      onClick={onClick}
      disabled={disabled}
      title={title}
      className="p-1.5 rounded hover:bg-slate-200 text-slate-700 transition-colors disabled:opacity-50 disabled:hover:bg-transparent"
    >
      <Icon className="w-4 h-4" />
    </button>
  );

  const Divider = () => <div className="w-px h-5 bg-slate-300 mx-1" />;

  return (
    <div className="flex items-center gap-1 px-3 py-2 bg-slate-100 border-b border-slate-200 overflow-x-auto">
      
      {/* File Actions */}
      <IconButton icon={FilePlus} onClick={() => onAction("new")} title="New" />
      <IconButton icon={FolderOpen} onClick={() => document.getElementById("notepad-file-input")?.click()} title="Open" />
      <div className="relative flex items-center">
        <IconButton icon={Save} onClick={onSave} title="Save" />
        {!isSaved && <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-amber-500 rounded-full" title="Unsaved changes" />}
      </div>
      <IconButton icon={Printer} onClick={onPrint} title="Print" />
      
      <Divider />
      
      {/* Edit Actions */}
      <IconButton icon={Undo2} onClick={() => onAction("undo")} title="Undo" />
      <IconButton icon={Redo2} onClick={() => onAction("redo")} title="Redo" />
      
      <Divider />
      
      <IconButton icon={Scissors} onClick={() => onAction("cut")} title="Cut" />
      <IconButton icon={Copy} onClick={() => onAction("copy")} title="Copy" />
      <IconButton icon={ClipboardPaste} onClick={() => onAction("paste")} title="Paste" />
      
      <Divider />
      
      <IconButton icon={Search} onClick={onFind} title="Find" />
      
      <Divider />
      
      {/* Font Settings */}
      <select 
        value={fontFamily} 
        onChange={(e) => setFontFamily(e.target.value)}
        className="h-7 text-sm border border-slate-300 rounded px-2 bg-white outline-none focus:border-blue-500"
      >
        {FONTS.map(f => <option key={f} value={f}>{f}</option>)}
      </select>
      
      <select 
        value={fontSize} 
        onChange={(e) => setFontSize(Number(e.target.value))}
        className="h-7 text-sm border border-slate-300 rounded px-2 bg-white outline-none focus:border-blue-500 w-16"
      >
        {SIZES.map(s => <option key={s} value={s}>{s}</option>)}
      </select>
      
      <div className="flex-1" />
      
      <IconButton 
        icon={isFullscreen ? Minimize : Maximize} 
        onClick={onToggleFullscreen} 
        title={isFullscreen ? "Exit Fullscreen" : "Fullscreen"} 
      />
      
    </div>
  );
}
