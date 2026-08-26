import { TOOLS, ToolDefinition } from "@/lib/tools";

export interface MatchResult {
  tools: ToolDefinition[];
  score: number;
}

const ABBREVIATIONS: Record<string, string> = {
  "bg": "background",
  "img": "image",
  "pics": "image",
  "pic": "image",
  "imgs": "image",
  "images": "image",
  "pdfs": "pdf",
  "vids": "video",
  "vid": "video",
  "videos": "video",
  "aud": "audio",
  "audios": "audio",
  "docs": "document",
  "doc": "document",
  "txt": "text",
  "jpg": "jpg",
  "jpeg": "jpg",
  "jfif": "jpg",
  "pngs": "png",
  "mp4s": "mp4",
  "xls": "excel",
  "xlsx": "excel",
  "ppt": "powerpoint",
  "pptx": "powerpoint",
  "docx": "word",
  "documents": "document",
  "file": "document",
  "files": "document",
  "combine": "merge",
  "combined": "merge",
  "combining": "merge",
  "join": "merge",
  "joined": "merge",
  "joining": "merge",
  "merged": "merge",
  "merging": "merge"
};

const KNOWN_VOCABULARY = [
  "image", "pdf", "video", "audio", "word", "excel", "powerpoint", "document", "file",
  "jpg", "png", "mp4", "gif", "webp", "avif",
  "convert", "compress", "merge", "split", "resize", "crop", "rotate", "remove", "upscale", "enhance",
  "background", "watermark", "to", "into"
];

function levenshteinDistance(a: string, b: string): number {
  if (a.length === 0) return b.length;
  if (b.length === 0) return a.length;
  
  const matrix = [];
  for (let i = 0; i <= b.length; i++) {
    matrix[i] = [i];
  }
  for (let j = 0; j <= a.length; j++) {
    matrix[0][j] = j;
  }
  
  for (let i = 1; i <= b.length; i++) {
    for (let j = 1; j <= a.length; j++) {
      if (b.charAt(i - 1) == a.charAt(j - 1)) {
        matrix[i][j] = matrix[i - 1][j - 1];
      } else {
        matrix[i][j] = Math.min(
          matrix[i - 1][j - 1] + 1,
          Math.min(matrix[i][j - 1] + 1, matrix[i - 1][j] + 1)
        );
      }
    }
  }
  return matrix[b.length][a.length];
}

function fuzzyCorrect(token: string): string {
  if (token.length <= 2) return token;
  for (const word of KNOWN_VOCABULARY) {
    if (token === word) return word;
    if (Math.abs(token.length - word.length) <= 2) {
      const dist = levenshteinDistance(token, word);
      if (token.length > 5 && dist <= 2) return word;
      if (token.length <= 5 && dist <= 1) return word;
    }
  }
  return token;
}

function normalize(text: string): string {
  let cleaned = text.toLowerCase()
    .trim()
    .replace(/[^\w\s\->]/g, " ")
    .replace(/\s+/g, " ");

  // Handle shorthand conversions like "jpg->png", "jpg2png"
  cleaned = cleaned.replace(/([a-z]+)\s*(?:->|2)\s*([a-z]+)/g, "$1 to $2");

  // Normalize multi-word actions
  cleaned = cleaned.replace(/\b(put|join|combine)\s+(.*?)\s+(together|into one)\b/g, "merge $2");
  cleaned = cleaned.replace(/\b(put together|join together|combine together|combine into one)\b/g, "merge");
  
  // Generic pattern for "make one pdf from multiple pdfs" -> "merge pdf"
  cleaned = cleaned.replace(/\b(?:make|create|build)\s+one\s+([a-z]+)\s+from\s+(?:multiple|several|many)\s+[a-z]+/g, "merge $1");

  let words = cleaned.split(" ");
  
  // Spellcheck and expand abbreviations
  words = words.map(w => {
    let corrected = fuzzyCorrect(w);
    return ABBREVIATIONS[corrected] || corrected;
  });

  cleaned = words.join(" ");

  // Remove common filler words
  cleaned = cleaned.replace(/\b(my|a|an|the|this|these|i|want|can|you|how|do|for|it|with)\b/g, " ").replace(/\s+/g, " ").trim();
  return cleaned;
}

interface ParsedIntent {
  action?: string;
  source?: string;
  target?: string;
  subject?: string;
}

function parseIntent(query: string): ParsedIntent {
  const intent: ParsedIntent = {};
  const tokens = query.split(" ");
  
  // 1. Detect Conversions
  const toIndex = tokens.indexOf("to") !== -1 ? tokens.indexOf("to") : tokens.indexOf("into");
  if (toIndex !== -1 && toIndex < tokens.length - 1) {
    intent.action = "convert";
    intent.target = tokens[toIndex + 1];
    if (toIndex > 0) {
      const potentialSource = tokens[toIndex - 1];
      if (!["convert", "change", "turn", "make"].includes(potentialSource)) {
        intent.source = potentialSource;
      }
    }
  } else if (tokens.includes("convert") || tokens.includes("change") || tokens.includes("turn") || tokens.includes("make") || tokens.includes("need")) {
    intent.action = "convert";
    const formats = tokens.filter(t => ["jpg", "png", "pdf", "image", "video", "audio", "word", "excel", "powerpoint", "document", "webp", "gif", "mp4"].includes(t));
    if (formats.length >= 2) {
      intent.source = formats[0];
      intent.target = formats[1];
    } else if (formats.length === 1) {
      intent.target = formats[0]; // "make png", target is usually what they want
    }
  }

  // 2. Detect Actions
  const actionKeywords = ["compress", "resize", "crop", "rotate", "merge", "split", "remove", "upscale", "enhance"];
  for (const action of actionKeywords) {
    if (tokens.includes(action) && !intent.action) {
      intent.action = action;
    }
  }

  // 3. Detect Source/Format if not conversion
  if (!intent.action || intent.action !== "convert") {
    const formats = tokens.filter(t => ["jpg", "png", "pdf", "image", "video", "audio", "word", "excel", "powerpoint", "document", "file"].includes(t));
    if (formats.length > 0) {
      intent.source = formats[0];
    }
  }

  // 4. Detect Subject
  if (tokens.includes("background") || tokens.includes("bg")) intent.subject = "background";
  if (tokens.includes("watermark")) intent.subject = "watermark";

  return intent;
}

export function matchTool(query: string): MatchResult {
  const originalQuery = query.toLowerCase().trim();
  const normalizedQuery = normalize(query);
  
  if (!normalizedQuery) {
    return { tools: [], score: 0 };
  }

  const intent = parseIntent(normalizedQuery);
  const queryTokens = normalizedQuery.split(" ");

  const scoredTools = TOOLS.map(tool => {
    let score = 0;
    const toolId = tool.id.toLowerCase();
    const toolTitle = normalize(tool.title);
    const toolCategory = tool.category.toLowerCase();
    
    const intentPatterns = (tool.intentPatterns || []).map(i => normalize(i));

    // 1. Exact Title Match
    if (toolTitle === normalizedQuery) {
      score = Math.max(score, 100);
    } else if (toolTitle.includes(normalizedQuery) && normalizedQuery.length > 5) {
      score = Math.max(score, 85);
    }

    // 2. Intent Parsing Logic
    if (intent.action) {
      if (intent.action === "convert" && intent.source && intent.target) {
        const exactConversionId = `${intent.source}-to-${intent.target}`;
        const imageFormats = ["png", "jpg", "jpeg", "webp", "gif", "avif"];
        
        if (toolId === exactConversionId) {
          score = Math.max(score, 98);
        } else if (toolId === `${intent.source}-to-image` && imageFormats.includes(intent.target)) {
          score = Math.max(score, 90); // e.g. pdf to png -> pdf to image
        } else if (toolId === `image-to-${intent.target}` && ["image"].includes(intent.source)) {
          score = Math.max(score, 90); // e.g. image to png -> image to pdf (if target was pdf), or if it matches directly
        } else if (toolId === `${intent.source}-converter` || toolId === `convert-${intent.source}`) {
          score = Math.max(score, 85); // fallback to general converter
        }
      } else if (intent.action === "convert" && intent.target && !intent.source) {
        if (toolId.endsWith(`-to-${intent.target}`)) {
          score = Math.max(score, 85); // Any tool converting to the target
        }
      } else if (intent.action && intent.source) {
        const specificActionId = `${intent.action}-${intent.source}`;
        const mappedSource = ["document", "file"].includes(intent.source) ? "pdf" : intent.source;
        const mappedActionId = `${intent.action}-${mappedSource}`;

        if (toolId === specificActionId) {
          score = Math.max(score, 98);
        } else if (toolId === mappedActionId) {
          score = Math.max(score, 96); // e.g. merge-document -> merge-pdf
        } else if (toolId.includes(intent.action) && (toolCategory === intent.source || toolCategory === mappedSource)) {
          score = Math.max(score, 90);
        }
      } else if (intent.action && intent.subject) {
         const subjectId = `${intent.action}-${intent.subject}`;
         if (toolId === subjectId) {
           score = Math.max(score, 98);
         }
      }
    }

    // 3. Exact Intent Pattern Match (Fallbacks)
    const exactIntentMatch = intentPatterns.some(phrase => normalizedQuery === phrase || normalizedQuery.includes(phrase));
    if (exactIntentMatch) {
      score = Math.max(score, 95);
    }

    // 4. Keyword & Token Matching
    let matchedKeywords = 0;
    let categoryMatch = false;

    queryTokens.forEach(token => {
      if (token.length <= 2) return;
      if (toolTitle.includes(token)) {
        score += 20; 
        matchedKeywords++;
      } else if ((tool.keywords || []).map(k=>normalize(k)).some(k => k.includes(token))) {
        score += 15; 
        matchedKeywords++;
      } else if (toolCategory === token) {
        categoryMatch = true; 
        score += 20;
      }
    });

    if (categoryMatch && matchedKeywords > 0 && score < 70) {
      score = 70; 
    }

    // Conflict Resolution adjustments for common vague queries
    if (toolId === "compress-image" || toolId === "compress-pdf" || toolId === "compress-video") {
      if (originalQuery.match(/\b(mb|kb|file size|size|heavy|reduce)\b/)) {
        score += 25;
      }
    }
    
    if (toolId === "resize-image") {
      if (originalQuery.match(/\b(width|height|pixels|px|dimensions|resolution|wide)\b/)) {
        score += 25; 
      }
    }

    if (toolId === "image-upscaler") {
      if (originalQuery.match(/\b(bigger|upscale|enlarge|enhance|clearer)\b/)) {
        score += 25;
      }
    }

    score = Math.min(score, 100);
    return { tool, score };
  });

  scoredTools.sort((a, b) => b.score - a.score);
  
  const topScore = scoredTools[0]?.score || 0;
  // Dynamic threshold: If we have an excellent match, only return excellent matches.
  const threshold = topScore >= 90 ? topScore - 5 : topScore - 15;
  const topTools = scoredTools.filter(t => t.score >= threshold && t.score >= 40).map(t => t.tool);

  return { tools: topTools.slice(0, 4), score: topScore };
}
