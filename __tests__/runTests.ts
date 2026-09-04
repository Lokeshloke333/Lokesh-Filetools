import assert from 'node:assert';
import { matchTool } from '../lib/assistant/toolMatcher';

function runTests() {
  const queries = [
    "image to webp",
    "img to webp",
    "photo to webp",
    "jpg to png",
    "png to jpg",
    "webp to png",
    "png to webp",
    "pdf to jpg",
    "jpg to pdf",
    "image to pdf",
    "pdf to image",
    "png2jpg",
    "jpg2png",
    "webp2png",
    "convert image to webp",
    "change photo to webp"
  ];

  const expectedResults: Record<string, { expectedFirst: string[], notExpectedFirst: string[] }> = {
    "image to webp": { expectedFirst: ["convert-image", "png-to-webp", "jpg-to-webp"], notExpectedFirst: ["webp-to-png", "webp-to-jpg", "png-to-jpg"] },
    "img to webp": { expectedFirst: ["convert-image", "png-to-webp", "jpg-to-webp"], notExpectedFirst: ["webp-to-png"] },
    "photo to webp": { expectedFirst: ["convert-image", "png-to-webp", "jpg-to-webp"], notExpectedFirst: ["webp-to-png"] },
    "jpg to png": { expectedFirst: ["jpg-to-png", "convert-image"], notExpectedFirst: ["png-to-jpg"] },
    "png to jpg": { expectedFirst: ["png-to-jpg", "convert-image"], notExpectedFirst: ["jpg-to-png"] },
    "webp to png": { expectedFirst: ["webp-to-png", "convert-image"], notExpectedFirst: ["png-to-webp"] },
    "png to webp": { expectedFirst: ["png-to-webp", "convert-image"], notExpectedFirst: ["webp-to-png"] },
    "pdf to jpg": { expectedFirst: ["pdf-to-image"], notExpectedFirst: ["image-to-pdf"] },
    "jpg to pdf": { expectedFirst: ["image-to-pdf"], notExpectedFirst: ["pdf-to-image"] },
    "image to pdf": { expectedFirst: ["image-to-pdf"], notExpectedFirst: ["pdf-to-image"] },
    "pdf to image": { expectedFirst: ["pdf-to-image"], notExpectedFirst: ["image-to-pdf"] },
    "png2jpg": { expectedFirst: ["png-to-jpg", "convert-image"], notExpectedFirst: ["jpg-to-png"] },
    "jpg2png": { expectedFirst: ["jpg-to-png", "convert-image"], notExpectedFirst: ["png-to-jpg"] },
    "webp2png": { expectedFirst: ["webp-to-png", "convert-image"], notExpectedFirst: ["png-to-webp"] },
    "convert image to webp": { expectedFirst: ["convert-image", "png-to-webp", "jpg-to-webp"], notExpectedFirst: ["webp-to-png"] },
    "change photo to webp": { expectedFirst: ["convert-image", "png-to-webp", "jpg-to-webp"], notExpectedFirst: ["webp-to-png"] }
  };

  let failed = 0;

  for (const query of queries) {
    try {
      const result = matchTool(query);
      assert(result.tools.length > 0, `No tools returned for "${query}"`);
      
      const topToolId = result.tools[0].id;
      const { expectedFirst, notExpectedFirst } = expectedResults[query];

      assert(expectedFirst.includes(topToolId), `"${query}": Expected one of ${JSON.stringify(expectedFirst)} to be first, got ${topToolId}`);
      assert(!notExpectedFirst.includes(topToolId), `"${query}": Did not expect ${topToolId} to be first`);
      console.log(`✅ "${query}" -> ${topToolId}`);
    } catch (err) {
      console.error(`❌ FAILED "${query}":`, err.message);
      failed++;
    }
  }

  if (failed > 0) {
    process.exit(1);
  }
}

runTests();
