/*
 * 总览页的“四时农庄图”：夜间农庄、田间、牧场、鱼塘与客栈。
 */
(function () {
  'use strict';

  const HERO = `
<svg class="hero-map" viewBox="0 0 820 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
  <defs>
    <linearGradient id="hSky" x1="0" y1="0" x2="0" y2="1">
      <stop stop-color="#09211c"/>
      <stop offset=".5" stop-color="#13362a"/>
      <stop offset="1" stop-color="#0c1b15"/>
    </linearGradient>
    <radialGradient id="hMoon" cx="50%" cy="50%" r="50%">
      <stop stop-color="#f4d88d" stop-opacity=".36"/>
      <stop offset=".45" stop-color="#f4d88d" stop-opacity=".14"/>
      <stop offset="1" stop-color="#f4d88d" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="hHillA" x1="0" y1="0" x2="0" y2="1">
      <stop stop-color="#17392f"/>
      <stop offset="1" stop-color="#0f251e"/>
    </linearGradient>
    <linearGradient id="hHillB" x1="0" y1="0" x2="0" y2="1">
      <stop stop-color="#1b4033"/>
      <stop offset="1" stop-color="#0d211a"/>
    </linearGradient>
    <linearGradient id="hWater" x1="0" y1="0" x2="1" y2="1">
      <stop stop-color="#23524d"/>
      <stop offset="1" stop-color="#0d2d2b"/>
    </linearGradient>
    <radialGradient id="hWindow" cx="50%" cy="50%" r="50%">
      <stop stop-color="#f5c56d" stop-opacity=".95"/>
      <stop offset="1" stop-color="#d18c3f" stop-opacity=".25"/>
    </radialGradient>
    <radialGradient id="hLamp" cx="50%" cy="50%" r="50%">
      <stop stop-color="#f6c568" stop-opacity=".5"/>
      <stop offset="1" stop-color="#f6c568" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="hInnGlow" x1="0" y1="0" x2="0" y2="1">
      <stop stop-color="#f3c166" stop-opacity=".34"/>
      <stop offset="1" stop-color="#f3c166" stop-opacity="0"/>
    </linearGradient>
    <pattern id="hRows" width="22" height="9" patternUnits="userSpaceOnUse">
      <path d="M0 8H22" stroke="#e1b15d" stroke-opacity=".4" stroke-width="1.6"/>
    </pattern>
    <pattern id="hRowsGreen" width="18" height="8" patternUnits="userSpaceOnUse">
      <path d="M0 7H18" stroke="#8cb37b" stroke-opacity=".28" stroke-width="1.4"/>
    </pattern>
    <radialGradient id="hVignette" cx="50%" cy="46%" r="73%">
      <stop offset=".55" stop-color="#000" stop-opacity="0"/>
      <stop offset="1" stop-color="#000" stop-opacity=".45"/>
    </radialGradient>
  </defs>

  <rect width="820" height="360" fill="url(#hSky)"/>
  <g fill="#eddaa7">
    <circle cx="42" cy="38" r="1.4" opacity=".5"/>
    <circle cx="97" cy="76" r="1" opacity=".3"/>
    <circle cx="151" cy="31" r="1.2" opacity=".4"/>
    <circle cx="210" cy="64" r="1.6" opacity=".35"/>
    <circle cx="276" cy="39" r="1" opacity=".25"/>
    <circle cx="338" cy="88" r="1.3" opacity=".35"/>
    <circle cx="397" cy="43" r="1" opacity=".3"/>
    <circle cx="460" cy="79" r="1.4" opacity=".4"/>
    <circle cx="521" cy="30" r="1.1" opacity=".25"/>
    <circle cx="585" cy="52" r="1.2" opacity=".3"/>
    <circle cx="719" cy="43" r="1.4" opacity=".35"/>
    <circle cx="772" cy="95" r="1" opacity=".3"/>
    <circle cx="790" cy="50" r="1.3" opacity=".25"/>
    <circle cx="63" cy="118" r="1" opacity=".2"/>
    <circle cx="743" cy="130" r="1" opacity=".25"/>
  </g>

  <circle cx="668" cy="66" r="88" fill="url(#hMoon)"/>
  <circle cx="668" cy="66" r="29" fill="#f5e1b2"/>
  <circle cx="658" cy="57" r="5" fill="#e7d09c" opacity=".5"/>
  <circle cx="680" cy="73" r="7" fill="#e7d09c" opacity=".4"/>

  <path d="M0 190 88 148 134 168 213 112 280 157 366 124 432 166 506 130 574 164 660 128 721 158 795 136 820 149V360H0Z" fill="#0f2a21"/>
  <path d="M0 225 79 195 150 214 225 182 304 216 383 190 463 222 544 185 616 216 694 185 762 211 820 191V360H0Z" fill="url(#hHillA)"/>
  <path d="M0 266C92 242 172 257 250 265 345 275 415 250 500 242 588 234 674 252 750 265 786 271 805 269 820 264V360H0Z" fill="url(#hHillB)"/>

  <g fill="#0c231b">
    <path d="M16 264c-2-22 6-36 14-52 9 16 17 30 13 52Z"/>
    <path d="M46 259c-2-18 5-30 11-43 7 13 13 25 10 43Z"/>
    <path d="M764 257c-2-21 6-35 14-50 8 15 16 29 12 50Z"/>
    <path d="M790 261c-2-14 4-24 9-34 6 10 11 20 8 34Z"/>
  </g>

  <path d="M389 252C369 281 350 304 342 360H380C385 313 399 288 410 260Z" fill="#b8945b" opacity=".18"/>

  <g transform="translate(318 126)">
    <ellipse cx="78" cy="135" rx="122" ry="31" fill="url(#hInnGlow)"/>
    <rect x="99" y="23" width="12" height="34" rx="2" fill="#2a1f15"/>
    <circle cx="106" cy="19" r="4" fill="#d7c3a2" opacity=".13"/>
    <circle cx="111" cy="10" r="6" fill="#d7c3a2" opacity=".09"/>
    <path d="M3 65 54 29h45l47 36Z" fill="#2c2016"/>
    <path d="M3 65 64 40M150 65 87 40" stroke="#d5aa64" stroke-opacity=".26" stroke-width="1.4"/>
    <rect x="18" y="65" width="113" height="65" fill="#17150f"/>
    <rect x="30" y="78" width="21" height="26" rx="2" fill="url(#hWindow)"/>
    <rect x="98" y="78" width="21" height="26" rx="2" fill="url(#hWindow)"/>
    <rect x="63" y="82" width="22" height="48" rx="2" fill="#2a1d12"/>
    <path d="M63 83 74 74 85 83" fill="none" stroke="#d5aa64" stroke-opacity=".35" stroke-width="1.3"/>
    <path d="M33 104V78M48 104V78M101 104V78M116 104V78M68 130V84M80 130V84" stroke="#e3b968" stroke-opacity=".3" stroke-width="1.4"/>
    <path d="M29 121H58M92 121H120" stroke="#c99f5c" stroke-opacity=".26" stroke-width="2"/>
    <circle cx="21" cy="72" r="17" fill="url(#hLamp)"/>
    <circle cx="131" cy="72" r="17" fill="url(#hLamp)"/>
    <circle cx="21" cy="71" r="4" fill="#f4c56d"/>
    <circle cx="131" cy="71" r="4" fill="#f4c56d"/>
    <path d="M139 130V103" stroke="#d2a660" stroke-opacity=".25" stroke-width="2"/>
    <path d="M137 103h11l-2 13h-7Z" fill="#c98840" opacity=".65"/>
  </g>

  <g transform="translate(72 254)">
    <path d="M14 14 221 10 251 81 32 84Z" fill="#0e1f14" stroke="#d4aa62" stroke-opacity=".28"/>
    <path d="M38 20 226 16 249 67 54 72Z" fill="url(#hRows)"/>
    <path d="M72 16 54 73M111 16 97 72M150 15 140 71M189 14 183 70" stroke="#0b1b11" stroke-width="4" opacity=".7"/>
    <g fill="#e5bf73" opacity=".72">
      <circle cx="63" cy="31" r="2.2"/><circle cx="94" cy="29" r="2.2"/><circle cx="134" cy="28" r="2.2"/><circle cx="174" cy="27" r="2.2"/><circle cx="211" cy="27" r="2"/>
      <circle cx="83" cy="47" r="2"/><circle cx="124" cy="47" r="2"/><circle cx="164" cy="46" r="2"/><circle cx="205" cy="45" r="2"/>
      <circle cx="74" cy="62" r="1.8"/><circle cx="116" cy="61" r="1.8"/><circle cx="156" cy="61" r="1.8"/><circle cx="197" cy="59" r="1.8"/>
    </g>
    <path d="M19 79 28 84M238 77 247 81" stroke="#ecbd6c" stroke-opacity=".35" stroke-width="2"/>
  </g>

  <g transform="translate(290 261)">
    <path d="M14 15C60-3 160-3 213 15L230 78 0 80Z" fill="#163026"/>
    <path d="M24 20C70 7 152 7 203 20L220 72 10 75Z" fill="url(#hRowsGreen)"/>
    <g fill="none" stroke="#d2ae72" stroke-opacity=".55" stroke-width="2">
      <path d="M13 26H209M8 47H215M3 68H221"/>
      <path d="M26 12V78M66 8V80M106 7V80M146 8V80M186 11V79M222 28V77M0 31V78"/>
    </g>
    <g fill="#eee4d2" opacity=".86">
      <ellipse cx="76" cy="56" rx="19" ry="10"/>
      <circle cx="62" cy="49" r="8"/><circle cx="77" cy="45" r="8"/><circle cx="90" cy="51" r="7"/>
      <ellipse cx="75" cy="74" rx="3" ry="8"/><ellipse cx="88" cy="74" rx="3" ry="8"/>
    </g>
    <g fill="#d9d0bf" opacity=".8">
      <ellipse cx="152" cy="49" rx="17" ry="9"/>
      <circle cx="140" cy="43" r="7"/><circle cx="154" cy="40" r="7"/><circle cx="165" cy="45" r="6"/>
      <ellipse cx="150" cy="64" rx="2.6" ry="7"/><ellipse cx="162" cy="64" rx="2.6" ry="7"/>
    </g>
    <ellipse cx="110" cy="70" rx="27" ry="6" fill="#b88843" opacity=".32"/>
  </g>

  <g transform="translate(544 270)">
    <ellipse cx="130" cy="35" rx="128" ry="39" fill="#0a1915" opacity=".7"/>
    <ellipse cx="130" cy="31" rx="122" ry="34" fill="url(#hWater)" stroke="#d7b16d" stroke-opacity=".25"/>
    <path d="M100 20C124 26 159 26 188 19" fill="none" stroke="#f0d69b" stroke-opacity=".28" stroke-width="2"/>
    <path d="M84 34C113 41 148 41 177 34" fill="none" stroke="#e7c588" stroke-opacity=".18" stroke-width="2"/>
    <path d="M109 48C129 52 158 51 177 46" fill="none" stroke="#e7c588" stroke-opacity=".14" stroke-width="2"/>
    <g fill="none" stroke="#6f9b78" stroke-opacity=".65" stroke-width="2" stroke-linecap="round">
      <path d="M25 62c-1-16 4-28 10-38M31 64c1-13 6-22 12-28M39 65c0-11 5-18 11-23"/>
      <path d="M235 58c0-13 5-23 11-32M241 61c2-12 7-20 13-26"/>
    </g>
    <path d="M196 17 224 8 228 14 201 26Z" fill="#59402b"/>
    <path d="M203 24 210 25 208 53 201 52Z" fill="#2d2117"/>
    <path d="M200 54C213 57 222 55 232 51" fill="none" stroke="#b89158" stroke-opacity=".35" stroke-width="3"/>
    <g fill="#b9d1bd" opacity=".4">
      <circle cx="90" cy="13" r="2"/><circle cx="110" cy="8" r="1.5"/><circle cx="145" cy="10" r="2"/><circle cx="169" cy="15" r="1.4"/>
    </g>
    <path d="M58 44c7-4 15-6 24-6M166 54c8-1 15-4 21-8" fill="none" stroke="#f2dbab" stroke-opacity=".18" stroke-width="2"/>
  </g>

  <rect width="820" height="360" fill="url(#hVignette)"/>
</svg>`;

  window.YYZ_ART = window.YYZ_ART || {};
  window.YYZ_ART.heroMap = function () { return HERO; };
})();
