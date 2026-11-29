import { existsSync } from 'node:fs';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const output = (relativePath) => path.join(root, 'public', relativePath);

await mkdir(path.dirname(output('images/avatar.webp')), { recursive: true });
await mkdir(path.dirname(output('projects/hoanh-thanh.webp')), { recursive: true });

if (existsSync(path.join(root, 'avatar.png'))) {
  await sharp(path.join(root, 'avatar.png'))
    .resize(720, 720, { fit: 'cover', position: 'attention' })
    .webp({ quality: 84 })
    .toFile(output('images/avatar.webp'));
}

const projectPreview = (from, to, accent, variant) => `
<svg xmlns="http://www.w3.org/2000/svg" width="960" height="600" viewBox="0 0 960 600">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#0c0f1a"/>
      <stop offset="1" stop-color="#151a2d"/>
    </linearGradient>
    <linearGradient id="accent" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${from}"/>
      <stop offset="1" stop-color="${to}"/>
    </linearGradient>
    <linearGradient id="soft" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${accent}" stop-opacity="0.28"/>
      <stop offset="1" stop-color="${accent}" stop-opacity="0.02"/>
    </linearGradient>
  </defs>
  <rect width="960" height="600" fill="url(#bg)"/>
  <circle cx="820" cy="90" r="230" fill="${to}" opacity="0.13"/>
  <circle cx="80" cy="540" r="200" fill="${from}" opacity="0.12"/>
  <rect x="92" y="92" width="776" height="416" rx="28" fill="#ffffff" opacity="0.045" stroke="#ffffff" stroke-opacity="0.12"/>
  <rect x="92" y="92" width="776" height="64" rx="28" fill="url(#accent)" opacity="0.16"/>
  <circle cx="132" cy="124" r="8" fill="${from}"/>
  <circle cx="158" cy="124" r="8" fill="${to}"/>
  <circle cx="184" cy="124" r="8" fill="${accent}"/>
  ${variant}
</svg>`;

const counterVariant = (accent, from, to) => `
  <rect x="128" y="196" width="230" height="270" rx="22" fill="url(#soft)" stroke="${accent}" stroke-opacity="0.35"/>
  <rect x="156" y="224" width="174" height="18" rx="9" fill="#ffffff" opacity="0.35"/>
  <rect x="156" y="262" width="130" height="12" rx="6" fill="#ffffff" opacity="0.18"/>
  <rect x="156" y="296" width="174" height="52" rx="14" fill="#ffffff" opacity="0.08"/>
  <rect x="156" y="362" width="174" height="52" rx="14" fill="#ffffff" opacity="0.08"/>
  <rect x="156" y="428" width="92" height="14" rx="7" fill="url(#accent)"/>
  <rect x="392" y="196" width="440" height="128" rx="22" fill="#ffffff" opacity="0.045" stroke="#ffffff" stroke-opacity="0.1"/>
  <rect x="420" y="224" width="150" height="14" rx="7" fill="#ffffff" opacity="0.3"/>
  <rect x="420" y="260" width="356" height="12" rx="6" fill="#ffffff" opacity="0.12"/>
  <rect x="420" y="282" width="268" height="12" rx="6" fill="#ffffff" opacity="0.12"/>
  <rect x="392" y="348" width="440" height="118" rx="22" fill="#ffffff" opacity="0.045" stroke="#ffffff" stroke-opacity="0.1"/>
  <rect x="420" y="382" width="54" height="50" rx="8" fill="${from}" opacity="0.75"/>
  <rect x="488" y="366" width="54" height="66" rx="8" fill="${to}" opacity="0.75"/>
  <rect x="556" y="350" width="54" height="82" rx="8" fill="url(#accent)"/>
  <rect x="624" y="372" width="54" height="60" rx="8" fill="${accent}" opacity="0.6"/>
  <rect x="692" y="392" width="54" height="40" rx="8" fill="#ffffff" opacity="0.2"/>`;

const semanticVariant = (accent, from, to) => `
  <rect x="140" y="200" width="680" height="64" rx="32" fill="#ffffff" opacity="0.07" stroke="${to}" stroke-opacity="0.45"/>
  <circle cx="180" cy="232" r="12" fill="none" stroke="${to}" stroke-width="4"/>
  <line x1="189" y1="241" x2="198" y2="250" stroke="${to}" stroke-width="4"/>
  <rect x="212" y="225" width="280" height="14" rx="7" fill="#ffffff" opacity="0.32"/>
  <rect x="596" y="218" width="178" height="28" rx="14" fill="url(#accent)"/>
  <rect x="140" y="300" width="314" height="166" rx="22" fill="url(#soft)" stroke="${from}" stroke-opacity="0.35"/>
  <rect x="170" y="332" width="190" height="16" rx="8" fill="#ffffff" opacity="0.35"/>
  <rect x="170" y="368" width="250" height="12" rx="6" fill="#ffffff" opacity="0.16"/>
  <rect x="170" y="392" width="210" height="12" rx="6" fill="#ffffff" opacity="0.16"/>
  <rect x="170" y="424" width="120" height="18" rx="9" fill="url(#accent)" opacity="0.8"/>
  <rect x="482" y="300" width="338" height="166" rx="22" fill="#ffffff" opacity="0.045" stroke="#ffffff" stroke-opacity="0.1"/>
  <circle cx="650" cy="382" r="58" fill="none" stroke="${from}" stroke-width="10" opacity="0.35"/>
  <circle cx="650" cy="382" r="58" fill="none" stroke="url(#accent)" stroke-width="10" stroke-dasharray="250 115" transform="rotate(-90 650 382)"/>
  <rect x="518" y="330" width="96" height="12" rx="6" fill="#ffffff" opacity="0.28"/>`;

const lmsVariant = (accent, from, to) => `
  <rect x="140" y="200" width="300" height="266" rx="22" fill="url(#soft)" stroke="${from}" stroke-opacity="0.35"/>
  <rect x="170" y="230" width="240" height="14" rx="7" fill="#ffffff" opacity="0.35"/>
  <rect x="170" y="268" width="240" height="66" rx="14" fill="#ffffff" opacity="0.06"/>
  <rect x="170" y="350" width="240" height="66" rx="14" fill="#ffffff" opacity="0.06"/>
  <rect x="170" y="432" width="138" height="14" rx="7" fill="url(#accent)"/>
  <rect x="470" y="200" width="350" height="120" rx="22" fill="#ffffff" opacity="0.045" stroke="#ffffff" stroke-opacity="0.1"/>
  <circle cx="520" cy="260" r="18" fill="url(#accent)" opacity="0.8"/>
  <rect x="554" y="244" width="200" height="12" rx="6" fill="#ffffff" opacity="0.3"/>
  <rect x="554" y="268" width="140" height="10" rx="5" fill="#ffffff" opacity="0.14"/>
  <rect x="470" y="346" width="350" height="120" rx="22" fill="#ffffff" opacity="0.045" stroke="#ffffff" stroke-opacity="0.1"/>
  <rect x="500" y="378" width="290" height="12" rx="6" fill="#ffffff" opacity="0.28"/>
  <rect x="500" y="408" width="220" height="12" rx="6" fill="#ffffff" opacity="0.14"/>
  <rect x="500" y="436" width="104" height="16" rx="8" fill="url(#accent)"/>`;

const reviewerVariant = (accent, from, to) => `
  <rect x="128" y="196" width="470" height="266" rx="22" fill="#ffffff" opacity="0.045" stroke="#ffffff" stroke-opacity="0.1"/>
  <rect x="156" y="222" width="92" height="12" rx="6" fill="${from}"/>
  <rect x="266" y="222" width="120" height="12" rx="6" fill="#ffffff" opacity="0.16"/>
  <rect x="156" y="262" width="300" height="10" rx="5" fill="#ffffff" opacity="0.18"/>
  <rect x="156" y="286" width="220" height="10" rx="5" fill="#ffffff" opacity="0.12"/>
  <rect x="156" y="310" width="272" height="10" rx="5" fill="#ffffff" opacity="0.18"/>
  <rect x="156" y="334" width="180" height="10" rx="5" fill="#ffffff" opacity="0.12"/>
  <rect x="156" y="358" width="248" height="10" rx="5" fill="#ffffff" opacity="0.18"/>
  <rect x="156" y="392" width="250" height="44" rx="12" fill="${to}" opacity="0.14" stroke="${to}" stroke-opacity="0.5"/>
  <rect x="174" y="406" width="130" height="10" rx="5" fill="${to}"/>
  <rect x="174" y="422" width="180" height="8" rx="4" fill="#ffffff" opacity="0.2"/>
  <rect x="624" y="196" width="208" height="266" rx="22" fill="url(#soft)" stroke="${accent}" stroke-opacity="0.35"/>
  <circle cx="728" cy="278" r="46" fill="none" stroke="${accent}" stroke-width="10" opacity="0.28"/>
  <circle cx="728" cy="278" r="46" fill="none" stroke="url(#accent)" stroke-width="10" stroke-dasharray="210 80" transform="rotate(-90 728 278)"/>
  <rect x="648" y="356" width="160" height="12" rx="6" fill="#ffffff" opacity="0.28"/>
  <rect x="648" y="384" width="120" height="10" rx="5" fill="#ffffff" opacity="0.16"/>
  <rect x="648" y="416" width="88" height="16" rx="8" fill="url(#accent)"/>`;

const previews = [
  ['hoanh-thanh.webp', '#5b50d6', '#3b7fc4', '#0f8a83', counterVariant],
  ['semantic-job.webp', '#5b50d6', '#0f8a83', '#3b7fc4', semanticVariant],
  ['lms.webp', '#0f8a83', '#3b7fc4', '#5b50d6', lmsVariant],
  ['ai-code-reviewer.webp', '#3b7fc4', '#5b50d6', '#0f8a83', reviewerVariant],
];

for (const [fileName, from, to, accent, variant] of previews) {
  const svg = projectPreview(from, to, accent, variant(accent, from, to));
  await sharp(Buffer.from(svg)).webp({ quality: 82 }).toFile(output(`projects/${fileName}`));
}

const ogSvg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#0c0f1a"/>
      <stop offset="1" stop-color="#151a2d"/>
    </linearGradient>
    <linearGradient id="brand" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#5b50d6"/>
      <stop offset="0.55" stop-color="#3b7fc4"/>
      <stop offset="1" stop-color="#0f8a83"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <circle cx="1050" cy="80" r="280" fill="#5b50d6" opacity="0.2"/>
  <circle cx="110" cy="590" r="240" fill="#0f8a83" opacity="0.2"/>
  <text x="90" y="180" font-family="Arial, sans-serif" font-size="30" fill="#a3abc2">Software Engineer Intern</text>
  <text x="90" y="300" font-family="Arial, sans-serif" font-size="86" font-weight="bold" fill="url(#brand)">Tran Van Trang</text>
  <text x="90" y="370" font-family="Arial, sans-serif" font-size="30" fill="#eef1fa">REST APIs · RBAC · Async processing · AI integration</text>
  <rect x="90" y="430" width="300" height="6" rx="3" fill="url(#brand)"/>
</svg>`;

await sharp(Buffer.from(ogSvg)).webp({ quality: 88 }).toFile(output('images/og-preview.webp'));

console.log('Generated WebP assets.');
