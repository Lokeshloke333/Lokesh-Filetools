"use client";

import React from "react";
import { ToolLayout } from "@/components/tool/ToolLayout";
import { ToolHeader } from "@/components/tool/ToolHeader";
import { FAQSection } from "@/components/tool/FAQSection";
import { AboutTool } from "@/components/tool/AboutTool";
import { RelatedTools } from "@/components/tool/RelatedTools";
import { OnlineNotepad } from "@/components/tool/notepad/OnlineNotepad";
import { FileText } from "lucide-react";
import Head from "next/head";

export default function OnlineNotepadPage() {
  const faqs = [
    {
      question: "Is my text saved automatically?",
      answer: "Yes, the Online Notepad automatically saves your content locally in your browser as you type. If you accidentally close the tab or refresh the page, your text will still be there when you return."
    },
    {
      question: "Can anyone else see my notes?",
      answer: "No. Your notes are stored exclusively in your browser's local storage. We do not transmit or save your text on our servers, ensuring complete privacy and security."
    },
    {
      question: "How do I save my notes to my computer?",
      answer: "You can save your notes as a standard text file (.txt) by using the 'Save' button in the toolbar or by navigating to File > Save As."
    },
    {
      question: "Is this notepad completely free to use?",
      answer: "Yes, the Online Notepad is completely free and requires no account or registration to use."
    }
  ];

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "Fileinator Online Notepad",
    "applicationCategory": "UtilitiesApplication",
    "operatingSystem": "Any",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD"
    },
    "description": "Free, secure, and fully functional online text editor. Write, format, and save notes directly in your browser."
  };

  return (
    <>
      <Head>
        <title>Online Notepad – Free Online Text Editor | Fileinator</title>
        <meta name="description" content="Free browser-based online notepad. Write, format, edit, and save notes instantly without installing any software." />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </Head>
      <ToolLayout>
        
        <ToolHeader 
          title="Online Notepad"
          subtitle="Free, secure, and fully functional online text editor. Write, format, and save notes directly in your browser."
          icon={<FileText className="w-6 h-6" />}
        />

        <div className="mt-8 mb-16">
          <OnlineNotepad />
        </div>

        <RelatedTools />
        
        <FAQSection faqs={faqs} />
        
        <AboutTool 
          title="About Online Notepad"
          content={
            <>
              <p>
                The Fileinator Online Notepad is a lightweight, browser-based text editor designed for quick notes, drafting text, and editing code snippets without the need for heavy word processing software.
              </p>
              <p>
                <strong>Key Features:</strong>
              </p>
              <ul className="list-disc pl-6 space-y-2 mt-2 mb-4">
                <li><strong>Auto-Save:</strong> Your work is automatically saved to your browser's local storage as you type, protecting you from accidental data loss.</li>
                <li><strong>Privacy First:</strong> All processing and storage happens locally on your device. We do not store your notes on our servers.</li>
                <li><strong>Rich Text & Formatting:</strong> Easily adjust font families, sizes, and layout options.</li>
                <li><strong>Import & Export:</strong> Seamlessly open existing <code>.txt</code> files from your computer or save your current work as a new text file.</li>
              </ul>
              <p>
                Whether you need a distraction-free writing environment, a quick place to paste and clean up formatting, or a tool to view and edit text files on a computer without a dedicated text editor, our Online Notepad provides a smooth, instantly available solution.
              </p>
            </>
          }
        />

      </ToolLayout>
    </>
  );
}
