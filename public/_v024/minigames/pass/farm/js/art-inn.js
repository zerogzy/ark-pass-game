/*
 * 客栈页的“夜间出餐口”场景：窗景、暖灯、木柜与柜台。
 */
(function () {
  'use strict';

  const SCENE = `
<svg class="inn-scene-svg" viewBox="0 0 900 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
  <defs>
    <linearGradient id="iSky" x1="0" y1="0" x2="0" y2="1">
      <stop stop-color="#06161a"/>
      <stop offset=".6" stop-color="#113432"/>
      <stop offset="1" stop-color="#18382c"/>
    </linearGradient>
    <linearGradient id="iHill" x1="0" y1="0" x2="0" y2="1">
      <stop stop-color="#12352c"/>
      <stop offset="1" stop-color="#081c17"/>
    </linearGradient>
    <linearGradient id="iWood" x1="0" y1="0" x2="0" y2="1">
      <stop stop-color="#1d2a22"/>
      <stop offset="1" stop-color="#0d1712"/>
    </linearGradient>
    <linearGradient id="iCounter" x1="0" y1="0" x2="0" y2="1">
      <stop stop-color="#4c3120"/>
      <stop offset=".14" stop-color="#342216"/>
      <stop offset="1" stop-color="#130d0a"/>
    </linearGradient>
    <linearGradient id="iCounterFront" x1="0" y1="0" x2="0" y2="1">
      <stop stop-color="#24170f"/>
      <stop offset="1" stop-color="#0d0907"/>
    </linearGradient>
    <radialGradient id="iMoonGlow" cx="50%" cy="50%" r="50%">
      <stop stop-color="#f0d38b" stop-opacity=".45"/>
      <stop offset=".5" stop-color="#f0d38b" stop-opacity=".14"/>
      <stop offset="1" stop-color="#f0d38b" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="iLampGlow" cx="50%" cy="50%" r="50%">
      <stop stop-color="#ffc66c" stop-opacity=".44"/>
      <stop offset=".38" stop-color="#ffb45c" stop-opacity=".15"/>
      <stop offset="1" stop-color="#ffb45c" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="iVignette" cx="50%" cy="44%" r="72%">
      <stop offset=".58" stop-color="#000" stop-opacity="0"/>
      <stop offset="1" stop-color="#000" stop-opacity=".5"/>
    </radialGradient>
    <clipPath id="iArch">
      <path d="M236 360V148C236 88 324 48 450 48C576 48 664 88 664 148V360Z"/>
    </clipPath>
    <filter id="iBlur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="16"/>
    </filter>
  </defs>

  <rect width="900" height="500" fill="url(#iWood)"/>
  <g stroke="#c6a364" stroke-opacity=".06" stroke-width="2">
    <path d="M0 74H900M0 132H900M0 190H900M0 248H900M0 306H900"/>
    <path d="M112 20V360M192 20V360M708 20V360M788 20V360"/>
  </g>

  <path d="M236 360V148C236 88 324 48 450 48C576 48 664 88 664 148V360Z" fill="url(#iSky)"/>
  <g clip-path="url(#iArch)">
    <circle cx="571" cy="116" r="90" fill="url(#iMoonGlow)"/>
    <circle cx="571" cy="116" r="29" fill="#f2dfb1"/>
    <circle cx="560" cy="108" r="6" fill="#e6d09c" opacity=".55"/>
    <g fill="#e8d6ad" opacity=".55">
      <circle cx="286" cy="98" r="1.5"/><circle cx="324" cy="72" r="1.2"/><circle cx="366" cy="121" r="1.4"/>
      <circle cx="410" cy="82" r="1.2"/><circle cx="469" cy="64" r="1.2"/><circle cx="529" cy="92" r="1.5"/>
      <circle cx="609" cy="69" r="1.2"/><circle cx="635" cy="151" r="1.3"/><circle cx="319" cy="163" r="1"/>
    </g>
    <path d="M0 314 91 259 154 287 231 229 301 270 373 241 443 280 528 232 595 270 675 233 744 267 829 238 900 268V380H0Z" fill="#0e2922" opacity=".88"/>
    <path d="M0 333C90 306 168 318 247 325 337 333 406 311 486 301 572 291 650 311 724 325 789 337 829 331 900 318V380H0Z" fill="url(#iHill)"/>
    <path d="M0 360C157 333 254 343 370 346 502 350 603 327 720 340 811 350 858 350 900 342V380H0Z" fill="#071611"/>
    <g fill="#f0c36b" opacity=".55">
      <circle cx="323" cy="321" r="2"/><circle cx="349" cy="328" r="1.5"/><circle cx="398" cy="317" r="2.2"/>
      <circle cx="431" cy="325" r="1.4"/><circle cx="496" cy="309" r="1.9"/><circle cx="542" cy="321" r="1.5"/>
      <circle cx="619" cy="316" r="2"/><circle cx="702" cy="333" r="1.6"/>
    </g>
    <g fill="none" stroke="#e7c789" stroke-opacity=".25">
      <path d="M302 337H360M458 316H503M612 334H652"/>
    </g>
    <g fill="none" stroke="#6b9078" stroke-opacity=".55" stroke-width="2">
      <path d="M251 360c3-21 9-36 18-49M260 360c2-14 7-25 13-34M647 360c-2-18-8-32-16-44M638 360c-2-12-6-22-12-30"/>
    </g>
    <path d="M0 227 900 220V360H0Z" fill="#0b1d17" opacity=".22"/>
  </g>

  <path d="M236 360V148C236 88 324 48 450 48C576 48 664 88 664 148V360" fill="none" stroke="#4e3520" stroke-width="15"/>
  <path d="M236 360V148C236 88 324 48 450 48C576 48 664 88 664 148V360" fill="none" stroke="#b48b52" stroke-opacity=".26" stroke-width="2"/>
  <path d="M450 48V360M236 176H664M236 268H664" fill="none" stroke="#4a3320" stroke-width="7"/>
  <path d="M239 361H661" stroke="#d1a15e" stroke-opacity=".4" stroke-width="5"/>
  <path d="M212 367H684" stroke="#2b1d12" stroke-width="14"/>

  <path d="M218 61C178 145 185 260 213 355L250 355C232 260 238 146 257 72Z" fill="#2e1811"/>
  <path d="M682 61C722 145 715 260 687 355L650 355C668 260 662 146 643 72Z" fill="#2e1811"/>
  <path d="M229 95C204 164 208 251 225 326M671 95C696 164 692 251 675 326" fill="none" stroke="#b07142" stroke-opacity=".18" stroke-width="2"/>

  <rect x="0" y="0" width="900" height="24" fill="#100d09"/>
  <rect x="0" y="21" width="900" height="7" fill="#3a2919"/>
  <path d="M0 24H900" stroke="#d2a45e" stroke-opacity=".18"/>

  <g>
    <path d="M141 0V58" stroke="#97723f" stroke-width="2"/>
    <circle cx="141" cy="102" r="105" fill="url(#iLampGlow)"/>
    <path d="M111 66H171L157 128H125Z" fill="#3e2818" stroke="#d1a15e" stroke-opacity=".45"/>
    <path d="M119 78H163M121 96H161M125 112H157" stroke="#c88f4c" stroke-opacity=".5"/>
    <rect x="131" y="126" width="20" height="5" rx="2" fill="#8f6a3f"/>
    <path d="M759 0V58" stroke="#97723f" stroke-width="2"/>
    <circle cx="759" cy="102" r="105" fill="url(#iLampGlow)"/>
    <path d="M729 66H789L775 128H743Z" fill="#3e2818" stroke="#d1a15e" stroke-opacity=".45"/>
    <path d="M737 78H781M739 96H779M743 112H775" stroke="#c88f4c" stroke-opacity=".5"/>
    <rect x="749" y="126" width="20" height="5" rx="2" fill="#8f6a3f"/>
  </g>

  <g opacity=".72">
    <rect x="34" y="180" width="158" height="9" fill="#2e2116"/>
    <rect x="42" y="127" width="27" height="53" rx="6" fill="#25342c" stroke="#a27f4b" stroke-opacity=".28"/>
    <rect x="45" y="141" width="21" height="7" fill="#c18c49" opacity=".45"/>
    <rect x="82" y="143" width="20" height="37" rx="5" fill="#503326"/>
    <rect x="83" y="151" width="18" height="5" fill="#e3bc7a" opacity=".45"/>
    <rect x="114" y="132" width="28" height="48" rx="8" fill="#334238" stroke="#a27f4b" stroke-opacity=".25"/>
    <path d="M121 122h14" stroke="#a27f4b" stroke-width="3"/>
    <rect x="152" y="150" width="17" height="30" rx="4" fill="#5a3b27"/>
    <path d="M158 142h5v8h-5z" fill="#c49c5a" opacity=".5"/>

    <rect x="711" y="180" width="154" height="9" fill="#2e2116"/>
    <rect x="721" y="131" width="26" height="49" rx="7" fill="#2d3b32" stroke="#a27f4b" stroke-opacity=".25"/>
    <rect x="753" y="146" width="21" height="34" rx="5" fill="#4a2f21"/>
    <rect x="786" y="122" width="24" height="58" rx="6" fill="#2a322a" stroke="#a27f4b" stroke-opacity=".3"/>
    <rect x="790" y="138" width="16" height="6" fill="#c18c49" opacity=".4"/>
    <rect x="821" y="152" width="16" height="28" rx="4" fill="#533421"/>
  </g>

  <g>
    <rect x="0" y="360" width="900" height="140" fill="url(#iCounterFront)"/>
    <rect x="0" y="350" width="900" height="21" fill="url(#iCounter)"/>
    <path d="M0 350H900" stroke="#c89a5b" stroke-opacity=".3" stroke-width="1.5"/>
    <path d="M0 371H900" stroke="#e0b36d" stroke-opacity=".15"/>
    <path d="M0 412H900M0 452H900" stroke="#a17243" stroke-opacity=".18"/>
    <g fill="#0c0806" opacity=".6">
      <rect x="72" y="400" width="174" height="51" rx="4"/>
      <rect x="354" y="400" width="192" height="51" rx="4"/>
      <rect x="654" y="400" width="174" height="51" rx="4"/>
    </g>
    <g stroke="#b68a54" stroke-opacity=".25" fill="none">
      <path d="M114 426h90M397 426h107M696 426h90"/>
    </g>

    <g transform="translate(70 314)">
      <ellipse cx="55" cy="37" rx="55" ry="9" fill="rgba(0,0,0,.35)"/>
      <ellipse cx="46" cy="33" rx="27" ry="8" fill="#8a7659"/>
      <path d="M24 30C24 11 68 11 68 30Z" fill="#6f7f73" stroke="#b89b6e" stroke-opacity=".35"/>
      <path d="M37 16C40 8 52 8 55 16" fill="none" stroke="#c2a36f" stroke-width="2"/>
      <circle cx="46" cy="9" r="3" fill="#b89b6e"/>
      <path d="M67 26C78 24 84 27 87 31" fill="none" stroke="#6f7f73" stroke-width="4"/>
      <ellipse cx="99" cy="33" rx="9" ry="4" fill="#6b5a41"/>
      <ellipse cx="118" cy="34" rx="9" ry="4" fill="#6b5a41"/>
    </g>

    <g transform="translate(780 321)">
      <ellipse cx="38" cy="25" rx="34" ry="7" fill="rgba(0,0,0,.35)"/>
      <path d="M15 17C20 3 40 3 45 17Z" fill="#58402b"/>
      <circle cx="22" cy="10" r="2.2" fill="#d1a45d"/><circle cx="30" cy="6" r="2.2" fill="#d1a45d"/>
      <circle cx="38" cy="10" r="2.2" fill="#d1a45d"/>
      <path d="M8 17H55" stroke="#a27846" stroke-width="3"/>
      <rect x="16" y="17" width="6" height="12" fill="#402c1d"/>
      <rect x="44" y="17" width="6" height="12" fill="#402c1d"/>
    </g>
  </g>

  <rect x="86" y="172" width="728" height="205" fill="url(#iLampGlow)" opacity=".35" filter="url(#iBlur)"/>
  <rect width="900" height="500" fill="url(#iVignette)"/>
</svg>`;

  window.YYZ_ART = window.YYZ_ART || {};
  window.YYZ_ART.innScene = function () { return SCENE; };
})();
