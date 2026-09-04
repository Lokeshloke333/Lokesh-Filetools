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
  "rm": "remove",
  "del": "delete",
  "conv": "convert",
  "fmt": "format",
  "js": "javascript",
  "ts": "typescript",
  "py": "python",
  "mp4": "video",
  "combine": "merge",
  "combined": "merge",
  "combining": "merge",
  "join": "merge",
  "joined": "merge",
  "joining": "merge",
  "merged": "merge",
  "merging": "merge"
};

const ACTION_WORDS = [
  "compress", "resize", "crop", "rotate", "convert", "merge", "combine", 
  "split", "remove", "extract", "format", "beautify", "optimize", "enhance", 
  "upscale", "trim", "cut", "generate", "create", "unlock", "protect", "translate"
];

const FILE_TYPES = [
  "image", "video", "audio", "document", "pdf", "jpg", "png", "webp", "gif", "mp4", "mp3",
  "wav", "flac", "word", "excel", "powerpoint", "javascript", "json", "html", "css", "xml", "php", "python"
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

function normalizedEditDistance(a: string, b: string): number {
  const dist = levenshteinDistance(a, b);
  const maxLen = Math.max(a.length, b.length);
  if (maxLen === 0) return 1;
  return 1 - dist / maxLen;
}

function fuzzyMatchWord(token: string, dictionary: string[]): string {
  if (token.length <= 2) return token;
  let bestMatch = token;
  let highestScore = 0;

  for (const word of dictionary) {
    if (token === word) return word;
    const score = normalizedEditDistance(token, word);
    if (score > highestScore && score >= 0.75) {
      highestScore = score;
      bestMatch = word;
    }
  }
  return bestMatch;
}

function normalizeInput(text: string): string {
  // Add spaces for squished common words like "jsformatter" -> "js formatter", "pdfmerge" -> "pdf merge"
  let spacedText = text
    .replace(/(js|javascript|json|html|css|xml|php|python|pdf|image|video|audio)(formatter|merge|split|compress|convert|resize|crop)/g, "$1 $2")
    .replace(/(merge|split|compress|convert|resize|crop)(pdf|image|video|audio|js|javascript|json)/g, "$1 $2");
    
  // Lowercase and remove punctuation except hyphens/underscores/spaces
  let cleaned = spacedText.toLowerCase()
    .replace(/[^\w\s\-_]/g, " ")
    .replace(/[\-_]/g, " ") // treat hyphens/underscores as space
    .replace(/\s+/g, " ")
    .trim();

  let words = cleaned.split(" ");
  
  // Spellcheck and expand abbreviations
  words = words.map(w => {
    let mapped = ABBREVIATIONS[w] || w;
    // Apply fuzzy correction to action words or file types if no direct match
    if (mapped === w) {
      mapped = fuzzyMatchWord(w, [...ACTION_WORDS, ...FILE_TYPES, "background", "watermark", "qr", "barcode"]);
    }
    return ABBREVIATIONS[mapped] || mapped;
  });

  cleaned = words.join(" ");
  // Remove common filler words
  cleaned = cleaned.replace(/\b(my|a|an|the|this|these|i|want|can|you|how|do|for|it|with|need|to|into|from)\b/g, " ").replace(/\s+/g, " ").trim();
  
  return cleaned;
}

const FORMAT_GROUPS: Record<string, string[]> = {
  image: ["jpg", "jpeg", "png", "webp", "gif", "bmp", "tiff", "svg", "avif"],
  pdf: ["pdf"],
  video: ["mp4", "mov", "avi", "mkv", "webm"],
  audio: ["mp3", "wav", "ogg", "m4a", "flac"],
  document: ["doc", "docx", "word", "pdf", "txt", "excel", "ppt"]
};

const FORMAT_SYNONYMS: Record<string, string> = {
  img: "image",
  photo: "image",
  picture: "image",
  pics: "image",
  pic: "image",
  jpeg: "jpg",
  jfif: "jpg",
  doc: "document",
  file: "document",
  vid: "video",
  vids: "video",
  aud: "audio"
};

function parseConversionQuery(query: string) {
  let q = query.toLowerCase()
    .replace(/([a-z]+)2([a-z]+)/gi, "$1 to $2")
    .replace(/\b2\b/g, "to")
    .replace(/\binto\b/g, "to")
    .replace(/[^\w\s\-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
    
  let words = q.split(" ").map(w => FORMAT_SYNONYMS[w] || ABBREVIATIONS[w] || w);
  q = words.join(" ");

  let sourceFormat = "";
  let targetFormat = "";
  let intent = "";

  let match = q.match(/\b([a-z]+)\s+to\s+([a-z]+)\b/);
  if (match) {
    sourceFormat = match[1];
    targetFormat = match[2];
    intent = "convert";
  } else {
    match = q.match(/\b(?:make|create|generate)\s+([a-z]+)\s+from\s+([a-z]+)\b/);
    if (match) {
      sourceFormat = match[2];
      targetFormat = match[1];
      intent = "convert";
    } else {
      match = q.match(/\b(?:convert|change|turn|make)\s+([a-z]+)\s+([a-z]+)\b/);
      if (match && match[1] !== "to" && match[2] !== "to") {
        sourceFormat = match[1];
        targetFormat = match[2];
        intent = "convert";
      }
    }
  }

  if (intent === "convert" && sourceFormat && targetFormat) {
    return { intent, sourceFormat, targetFormat };
  }
  
  return null;
}

function getToolFormats(tool: ToolDefinition) {
  let sourceFormats: string[] = [];
  let targetFormats: string[] = [];

  const idMatch = tool.id.match(/^([a-z0-9]+)-to-([a-z0-9]+)$/);
  if (idMatch) {
    sourceFormats.push(idMatch[1]);
    targetFormats.push(idMatch[2]);
  } else if (tool.id === "convert-image") {
    const formats = ["jpg", "png", "webp", "avif", "gif", "image"];
    sourceFormats = [...formats];
    targetFormats = [...formats];
  } else if (tool.id === "convert-video") {
    const formats = ["mp4", "avi", "mov", "webm", "video"];
    sourceFormats = [...formats];
    targetFormats = [...formats];
  } else if (tool.id === "convert-audio") {
    const formats = ["mp3", "wav", "flac", "aac", "ogg", "m4a", "audio"];
    sourceFormats = [...formats];
    targetFormats = [...formats];
  }
  
  return { sourceFormats, targetFormats };
}

function matchesFormat(requested: string, toolFormats: string[]): { matches: boolean, exact: boolean } {
  if (toolFormats.includes(requested)) return { matches: true, exact: true };
  
  for (const toolFmt of toolFormats) {
    if (FORMAT_GROUPS[toolFmt] && FORMAT_GROUPS[toolFmt].includes(requested)) {
      return { matches: true, exact: false };
    }
  }

  if (FORMAT_GROUPS[requested] && toolFormats.some(f => FORMAT_GROUPS[requested].includes(f))) {
    return { matches: true, exact: false };
  }
  
  return { matches: false, exact: false };
}

export function matchTool(query: string): MatchResult {
  const originalQuery = query.toLowerCase().trim();
  const conv = parseConversionQuery(originalQuery);
  const normalizedQuery = normalizeInput(query);
  
  if (!normalizedQuery) {
    return { tools: [], score: 0 };
  }

  const queryTokens = normalizedQuery.split(" ");
  
  // Identify actions and filetypes in the query
  const queryActions = queryTokens.filter(t => ACTION_WORDS.includes(t));
  const queryFileTypes = queryTokens.filter(t => FILE_TYPES.includes(t) || t === "background" || t === "watermark" || t === "qr" || t === "barcode");

  const scoredTools = TOOLS.map(tool => {
    let score = 0;
    const toolTitle = normalizeInput(tool.title);
    const aliases = (tool.aliases || []).map(a => normalizeInput(a));
    const keywords = (tool.keywords || []).map(k => normalizeInput(k));
    const intentPatterns = (tool.intentPatterns || []).map(i => normalizeInput(i));
    
    // Combine all search targets
    const exactTargets = [toolTitle, ...aliases];
    
    // 1. Exact Match
    if (exactTargets.includes(normalizedQuery)) {
      score = Math.max(score, toolTitle === normalizedQuery ? 100 : 95);
    } else {
      // Check substring exact matches
      for (const target of exactTargets) {
        if (target && normalizedQuery.includes(target) && target.length > 5) {
          score = Math.max(score, 90);
        } else if (target && target.includes(normalizedQuery) && normalizedQuery.length > 4) {
          score = Math.max(score, 88);
        }
      }
    }

    // 2. Action + File Type Intent Match
    if (queryActions.length > 0 && queryFileTypes.length > 0) {
      const toolTokens = toolTitle.split(" ");
      const toolActions = toolTokens.filter(t => ACTION_WORDS.includes(t));
      const toolFileTypes = toolTokens.filter(t => FILE_TYPES.includes(t) || t === "background" || t === "watermark" || t === "qr" || t === "barcode");
      
      const hasActionMatch = queryActions.some(qa => toolActions.includes(qa) || toolTitle.includes(qa) || aliases.some(a => a.includes(qa)));
      const hasFileTypeMatch = queryFileTypes.some(qf => toolFileTypes.includes(qf) || toolTitle.includes(qf) || aliases.some(a => a.includes(qf)));
      
      if (hasActionMatch && hasFileTypeMatch) {
        score = Math.max(score, 85);
      }
    }

    // 3. Keyword / Token Match
    let matchedKeywords = 0;
    const allToolTokens = new Set([...toolTitle.split(" "), ...aliases.flatMap(a => a.split(" ")), ...keywords.flatMap(k => k.split(" "))]);
    
    for (const token of queryTokens) {
      if (token.length <= 2) continue;
      
      let tokenMatched = false;
      for (const toolToken of allToolTokens) {
        if (toolToken === token) {
          tokenMatched = true;
          break;
        }
        // Fuzzy token match
        if (toolToken.length > 3 && normalizedEditDistance(token, toolToken) >= 0.8) {
          tokenMatched = true;
          break;
        }
      }
      
      if (tokenMatched) matchedKeywords++;
    }

    if (matchedKeywords > 0) {
      const tokenMatchRatio = matchedKeywords / queryTokens.filter(t => t.length > 2).length || 1;
      if (tokenMatchRatio === 1 && matchedKeywords >= 2) {
        score = Math.max(score, 85);
      } else if (matchedKeywords >= 2) {
        score = Math.max(score, 75);
      } else if (matchedKeywords === 1) {
        score = Math.max(score, 45); // Single weak keyword
      }
    }

    // 4. Intent Patterns
    if (intentPatterns.some(p => p.includes(normalizedQuery) || normalizedQuery.includes(p))) {
      score = Math.max(score, 80);
    }
    
    // Conflict resolution logic from old implementation
    if (["compress-image", "compress-pdf", "compress-video"].includes(tool.id)) {
      if (originalQuery.match(/\b(mb|kb|file size|size|heavy|reduce|smaller)\b/)) score += 15;
    }
    if (tool.id === "resize-image") {
      if (originalQuery.match(/\b(width|height|pixels|px|dimensions|resolution|wide)\b/)) score += 15;
    }
    if (tool.id === "image-upscaler") {
      if (originalQuery.match(/\b(bigger|upscale|enlarge|enhance|clearer)\b/)) score += 15;
    }

    score = Math.min(score, 100);

    // 5. Explicit Conversion Direction Scoring
    if (conv) {
      const toolFmts = getToolFormats(tool);
      const sm = matchesFormat(conv.sourceFormat, toolFmts.sourceFormats);
      const tm = matchesFormat(conv.targetFormat, toolFmts.targetFormats);
      const rsm = matchesFormat(conv.targetFormat, toolFmts.sourceFormats);
      const rtm = matchesFormat(conv.sourceFormat, toolFmts.targetFormats);

      let dirScore = 0;
      if (sm.matches) dirScore += sm.exact ? 35 : 25;
      if (tm.matches) dirScore += tm.exact ? 35 : 25;
      if (sm.matches && tm.matches) dirScore += 40;

      score += dirScore;

      const isBidirectional = tool.id.startsWith('convert-');
      if (rsm.matches && rtm.matches && !isBidirectional) {
          score -= 100;
      }
    }

    return { tool, score };
  });

  scoredTools.sort((a, b) => b.score - a.score);
  
  const topScore = scoredTools[0]?.score || 0;
  // If top score is high, enforce a strict threshold to drop irrelevants
  const threshold = topScore >= 85 ? topScore - 10 : topScore - 15;
  
  const topTools = scoredTools
    .filter(t => t.score >= threshold && t.score >= 40)
    .map(t => t.tool);

  // Fallback to old tools length logic
  return { tools: topTools.slice(0, 4), score: topScore };
}
