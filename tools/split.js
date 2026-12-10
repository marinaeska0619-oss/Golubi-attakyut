// Prepares index.html for inline <script src> extraction: writes game.js and rewires index.html.
const fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const m=html.match(/<script>\n([\s\S]*)\n<\/script>/);
if(!m)throw new Error('inline script not found');
fs.writeFileSync(path.join(root,'game.js'),m[1]);
const out=html.replace(m[0],'<script src="game.js" defer></script>');
fs.writeFileSync(path.join(root,'index.html'),out);
console.log('split: game.js',m[1].length,'bytes; index.html',out.length,'bytes');
