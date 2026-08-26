"use client";

import React, { useState, useEffect, useRef } from "react";
import { NotepadMenu } from "./NotepadMenu";
import { NotepadToolbar } from "./NotepadToolbar";
import { FindDialog } from "./FindDialog";
import { Maximize, Minimize } from "lucide-react";

export function OnlineNotepad() {
  const [content, setContent] = useState("");
  const [fontFamily, setFontFamily] = useState("Arial");
  const [fontSize, setFontSize] = useState(16);
  const [wordWrap, setWordWrap] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showFind, setShowFind] = useState(false);
  const [lastSavedState, setLastSavedState] = useState("");
  const [isClient, setIsClient] = useState(false);
  
  const editorRef = useRef<HTMLTextAreaElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Initialize on client
  useEffect(() => {
    setIsClient(true);
    const saved = localStorage.getItem("notepad-content");
    if (saved !== null) {
      setContent(saved);
      setLastSavedState(saved);
    }
    const savedFont = localStorage.getItem("notepad-font");
    if (savedFont) setFontFamily(savedFont);
    const savedSize = localStorage.getItem("notepad-size");
    if (savedSize) setFontSize(Number(savedSize));
    const savedWrap = localStorage.getItem("notepad-wrap");
    if (savedWrap !== null) setWordWrap(savedWrap === "true");
  }, []);

  // Auto-save
  useEffect(() => {
    if (isClient) {
      const timeoutId = setTimeout(() => {
        localStorage.setItem("notepad-content", content);
        setLastSavedState(content);
      }, 1000); // Debounce auto-save
      return () => clearTimeout(timeoutId);
    }
  }, [content, isClient]);

  // Persist settings
  useEffect(() => {
    if (isClient) {
      localStorage.setItem("notepad-font", fontFamily);
      localStorage.setItem("notepad-size", fontSize.toString());
      localStorage.setItem("notepad-wrap", wordWrap.toString());
    }
  }, [fontFamily, fontSize, wordWrap, isClient]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "s") {
        e.preventDefault();
        handleSave();
      }
      if ((e.ctrlKey || e.metaKey) && e.key === "o") {
        e.preventDefault();
        document.getElementById("notepad-file-input")?.click();
      }
      if ((e.ctrlKey || e.metaKey) && e.key === "f") {
        e.preventDefault();
        setShowFind(true);
      }
      if ((e.ctrlKey || e.metaKey) && e.key === "p") {
        e.preventDefault();
        handlePrint();
      }
    };
    
    // We attach to the container so we only catch events when focused in the tool,
    // but attaching to window allows global shortcuts if desired. Let's attach to window for ease of use.
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [content]);

  // Handle Fullscreen natively
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", handleFullscreenChange);
  }, []);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      containerRef.current?.requestFullscreen().catch(err => {
        console.error(`Error attempting to enable fullscreen: ${err.message}`);
      });
    } else {
      document.exitFullscreen();
    }
  };

  const execCommand = (command: string) => {
    if (editorRef.current) {
      editorRef.current.focus();
      document.execCommand(command, false, undefined);
      // For textarea, execCommand might not work in all modern browsers for cut/copy/paste, 
      // but it still works for undo/redo. Let's handle manually if needed.
    }
  };

  const handleAction = (action: string) => {
    if (!editorRef.current) return;
    
    const textarea = editorRef.current;
    textarea.focus();

    switch (action) {
      case "new":
        if (content.trim() !== "" && !window.confirm("You have text. Create new document and clear everything?")) return;
        setContent("");
        break;
      case "cut":
        document.execCommand("cut");
        break;
      case "copy":
        document.execCommand("copy");
        break;
      case "paste":
        // Modern browsers block execCommand('paste') for security.
        // So we might need to rely on users using Ctrl+V, or use Clipboard API.
        navigator.clipboard.readText().then(text => {
          const start = textarea.selectionStart;
          const end = textarea.selectionEnd;
          const newText = content.substring(0, start) + text + content.substring(end);
          setContent(newText);
          setTimeout(() => {
            textarea.selectionStart = textarea.selectionEnd = start + text.length;
          }, 0);
        }).catch(err => {
          console.error("Failed to read clipboard contents: ", err);
          alert("Please use Ctrl+V (or Cmd+V) to paste.");
        });
        break;
      case "undo":
        document.execCommand("undo");
        break;
      case "redo":
        document.execCommand("redo");
        break;
      case "select-all":
        textarea.select();
        break;
    }
  };

  const handleOpen = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    if (content.trim() !== "" && !window.confirm("Opening a file will replace your current text. Continue?")) {
      e.target.value = "";
      return;
    }
    
    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target?.result;
      if (typeof text === "string") {
        setContent(text);
      }
    };
    reader.readAsText(file);
    e.target.value = ""; // Reset input
  };

  const handleSave = () => {
    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Fileinator-Notes.txt";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handlePrint = () => {
    // Create a temporary iframe to print just the content
    const iframe = document.createElement("iframe");
    iframe.style.position = "absolute";
    iframe.style.top = "-9999px";
    document.body.appendChild(iframe);
    
    const doc = iframe.contentWindow?.document;
    if (doc) {
      doc.open();
      doc.write(`
        <html>
          <head>
            <title>Print - Online Notepad</title>
            <style>
              body { font-family: ${fontFamily}, sans-serif; font-size: ${fontSize}px; white-space: pre-wrap; padding: 20px; }
            </style>
          </head>
          <body>${content.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</body>
        </html>
      `);
      doc.close();
      
      iframe.contentWindow?.focus();
      iframe.contentWindow?.print();
    }
    
    setTimeout(() => {
      document.body.removeChild(iframe);
    }, 1000);
  };

  const insertText = (text: string) => {
    if (!editorRef.current) return;
    const textarea = editorRef.current;
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const newText = content.substring(0, start) + text + content.substring(end);
    setContent(newText);
    setTimeout(() => {
      textarea.selectionStart = textarea.selectionEnd = start + text.length;
      textarea.focus();
    }, 0);
  };

  const isSaved = content === lastSavedState;

  if (!isClient) return <div className="h-[600px] rounded-xl bg-white border border-slate-200 animate-pulse" />;

  return (
    <div 
      ref={containerRef}
      className={`flex flex-col bg-white border border-slate-200 shadow-sm transition-all duration-200 ${
        isFullscreen ? "fixed inset-0 z-50 rounded-none w-full h-full" : "rounded-xl overflow-hidden h-[700px]"
      }`}
    >
      <input 
        type="file" 
        id="notepad-file-input" 
        accept=".txt,.md,.csv,.json" 
        className="hidden" 
        onChange={handleOpen} 
      />

      {/* Top Menu Bar */}
      <NotepadMenu 
        onAction={handleAction}
        onSave={handleSave}
        onPrint={handlePrint}
        onFind={() => setShowFind(true)}
        onToggleWrap={() => setWordWrap(!wordWrap)}
        wordWrap={wordWrap}
        onZoomIn={() => setFontSize(prev => Math.min(prev + 2, 72))}
        onZoomOut={() => setFontSize(prev => Math.max(prev - 2, 8))}
        onResetZoom={() => setFontSize(16)}
        isFullscreen={isFullscreen}
        onToggleFullscreen={toggleFullscreen}
        onInsert={(type) => {
          if (type === "date") insertText(new Date().toLocaleDateString());
          if (type === "time") insertText(new Date().toLocaleTimeString());
          if (type === "datetime") insertText(new Date().toLocaleString());
          if (type === "line") insertText("\n----------------------------------------\n");
        }}
      />

      {/* Formatting Toolbar */}
      <NotepadToolbar 
        fontFamily={fontFamily}
        setFontFamily={setFontFamily}
        fontSize={fontSize}
        setFontSize={setFontSize}
        onAction={handleAction}
        onSave={handleSave}
        onPrint={handlePrint}
        onFind={() => setShowFind(true)}
        isFullscreen={isFullscreen}
        onToggleFullscreen={toggleFullscreen}
        isSaved={isSaved}
      />

      {/* Editor Area */}
      <div className="relative flex-1 flex flex-col bg-[#fdfdfd]">
        <textarea
          ref={editorRef}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className={`flex-1 w-full h-full resize-none outline-none p-4 md:p-6 lg:p-8 bg-transparent ${wordWrap ? "whitespace-pre-wrap" : "whitespace-pre overflow-x-auto"}`}
          style={{
            fontFamily: fontFamily,
            fontSize: `${fontSize}px`,
            lineHeight: 1.5,
            color: "#1e293b"
          }}
          placeholder="Start typing your notes here..."
          spellCheck={false}
        />
        
        {/* Find Dialog overlay */}
        {showFind && (
          <FindDialog 
            onClose={() => setShowFind(false)} 
            editorRef={editorRef}
            content={content}
          />
        )}
      </div>

      {/* Status Bar */}
      <div className="h-8 border-t border-slate-200 bg-slate-50 flex items-center justify-between px-4 text-xs text-slate-500">
        <div className="flex items-center gap-4">
          <span>{isSaved ? "Saved to local storage" : "Unsaved changes"}</span>
          <span>Chars: {content.length}</span>
          <span>Words: {content.trim() ? content.trim().split(/\s+/).length : 0}</span>
        </div>
        <div className="flex items-center gap-4">
          <span>{wordWrap ? "Word Wrap: On" : "Word Wrap: Off"}</span>
          <span>{fontSize}px</span>
          <button 
            onClick={toggleFullscreen}
            className="hover:text-blue-600 transition-colors"
          >
            {isFullscreen ? <Minimize className="w-3.5 h-3.5" /> : <Maximize className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>
    </div>
  );
}
