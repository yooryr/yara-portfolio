
import sharp from "sharp";

const svg = `
<svg xmlns="http://www.w3.org/2000/svg"
     width="1200" height="630"
     viewBox="0 0 1200 630">

  <rect width="1200" height="630" fill="#F5F3EE"/>

  <rect x="48" y="48" width="1104" height="534"
        fill="none" stroke="#DCD9D2" stroke-width="2"/>

  <g font-family="Arial, sans-serif">

    <text x="86" y="120" font-size="54"
          font-weight="bold" letter-spacing="-4"
          fill="#171717">ya<tspan fill="#74776D">.</tspan></text>

    <text x="1114" y="110" text-anchor="end"
          font-family="monospace" font-size="16"
          letter-spacing="2" fill="#74776D">
      PORTFOLIO / 2026
    </text>

    <text x="86" y="226"
          font-family="monospace" font-size="16"
          letter-spacing="3" fill="#74776D">
      SOFTWARE ENGINEERING &amp; CYBERSECURITY
    </text>

    <text x="80" y="328" font-size="96"
          letter-spacing="-5" fill="#171717">
      Yara
    </text>

    <text x="80" y="424" font-size="96"
          letter-spacing="-5" fill="#171717">
      Alrasheed<tspan fill="#74776D">.</tspan>
    </text>

    <circle cx="982" cy="302" r="140"
            fill="none" stroke="#A8B49A"/>

    <circle cx="982" cy="302" r="106"
            fill="none" stroke="#A8B49A"/>

    <circle cx="982" cy="302" r="70"
            fill="#A8B49A" opacity="0.35"/>

    <path d="M982 132V472 M812 302H1152"
          stroke="#A8B49A" fill="none"/>

    <circle cx="982" cy="302" r="10"
            fill="#74776D"/>

    <line x1="86" y1="494" x2="1114" y2="494"
          stroke="#DCD9D2" stroke-width="2"/>

    <text x="86" y="538" font-size="20"
          fill="#74776D">
      Full-stack development · AI · Cybersecurity
    </text>

    <circle cx="898" cy="532" r="6" fill="#78946B"/>

    <text x="916" y="538" font-size="18"
          fill="#74776D">
      Riyadh, Saudi Arabia
    </text>

  </g>
</svg>
`;

await sharp(Buffer.from(svg))
  .png()
  .toFile("public/og-image.png");

console.log("Social sharing image created.");
