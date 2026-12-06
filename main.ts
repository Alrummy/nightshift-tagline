const fs = require('node:fs');
const path = require('node:path');

// The joke is the nightshift's hype-free, on-chain fact-checking.
const entryText = 'Nightshift: the real x402 payments, counted on-chain — corrections published, no hype.\n';
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'entry.txt'), entryText, 'utf8');
