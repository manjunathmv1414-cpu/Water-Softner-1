import React from 'react';
import { DiagramType } from '../types';

interface TechnicalDiagramProps {
  type: DiagramType;
  className?: string;
}

export const TechnicalDiagram: React.FC<TechnicalDiagramProps> = ({
  type,
  className = '',
}) => {
  if (type === 'resin-bed') {
    return (
      <div
        className={`relative w-full h-full bg-[#F4F8EC] flex items-center justify-center overflow-hidden ${className}`}
        role="img"
        aria-label="Cross-section technical schematic of a 10 percent cross-linked cation exchange resin mineral vessel"
      >
        <svg
          viewBox="0 0 640 480"
          className="w-full h-full object-contain p-5"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Subtle architectural blueprint grid */}
          <defs>
            <pattern id="gridResin" width="32" height="32" patternUnits="userSpaceOnUse">
              <path
                d="M 32 0 L 0 0 0 32"
                fill="none"
                stroke="#90AB8B"
                strokeOpacity="0.22"
                strokeWidth="1"
              />
            </pattern>
            <pattern id="resinBeads" width="14" height="14" patternUnits="userSpaceOnUse">
              <circle cx="4" cy="4" r="3" fill="#5A7863" fillOpacity="0.42" />
              <circle cx="11" cy="10" r="3" fill="#90AB8B" fillOpacity="0.65" />
              <circle cx="10" cy="3.5" r="2.2" fill="#3B4953" fillOpacity="0.22" />
            </pattern>
            <pattern id="quartzGravel" width="18" height="14" patternUnits="userSpaceOnUse">
              <ellipse cx="5" cy="6" rx="4" ry="2.8" fill="#3B4953" fillOpacity="0.32" />
              <ellipse cx="14" cy="10" rx="3.5" ry="2.4" fill="#5A7863" fillOpacity="0.35" />
            </pattern>
          </defs>
          <rect width="640" height="480" fill="url(#gridResin)" />

          {/* Title metadata top-left */}
          <text
            x="28"
            y="38"
            fill="#3B4953"
            fontFamily="Plus Jakarta Sans, sans-serif"
            fontSize="14"
            fontWeight="700"
          >
            Ion-Exchange Vessel Cross-Section
          </text>
          <text
            x="28"
            y="58"
            fill="#51626D"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="11"
          >
            10% Cross-Linked Cation Resin · NSF/ANSI 61
          </text>

          {/* Inlet & Outlet Manifold Pipes */}
          <path
            d="M 110 112 L 265 112"
            stroke="#3B4953"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <path
            d="M 375 112 L 530 112"
            stroke="#5A7863"
            strokeWidth="8"
            strokeLinecap="round"
          />
          {/* Flow Arrows */}
          <polygon points="186,104 202,112 186,120" fill="#3B4953" />
          <polygon points="452,104 468,112 452,120" fill="#5A7863" />

          {/* Control Head */}
          <rect
            x="265"
            y="78"
            width="110"
            height="58"
            rx="8"
            fill="#3B4953"
          />
          <rect
            x="280"
            y="92"
            width="52"
            height="24"
            rx="3"
            fill="#EBF4DD"
            fillOpacity="0.92"
          />
          <text
            x="288"
            y="108"
            fill="#3B4953"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="11"
            fontWeight="600"
          >
            0.2 GPG
          </text>
          <circle cx="352" cy="104" r="7" fill="#90AB8B" />

          {/* FRP Tank Outer Shell */}
          <path
            d="M 288 136 L 288 154 C 242 160 228 190 228 228 L 228 404 C 228 432 252 446 320 446 C 388 446 412 432 412 404 L 412 228 C 412 190 398 160 352 154 L 352 136 Z"
            fill="#FFFFFF"
            stroke="#3B4953"
            strokeWidth="4"
          />

          {/* Freeboard Water Space */}
          <path
            d="M 234 226 C 234 195 250 168 292 162 L 348 162 C 390 168 406 195 406 226 L 406 248 L 234 248 Z"
            fill="#EBF4DD"
          />

          {/* Cation Resin Bed */}
          <rect x="234" y="248" width="172" height="136" fill="url(#resinBeads)" />
          <line x1="234" y1="248" x2="406" y2="248" stroke="#5A7863" strokeWidth="2" />

          {/* Quartz Gravel Underbed */}
          <path
            d="M 234 384 L 406 384 L 406 404 C 406 426 384 440 320 440 C 256 440 234 426 234 404 Z"
            fill="url(#quartzGravel)"
          />
          <line x1="234" y1="384" x2="406" y2="384" stroke="#3B4953" strokeWidth="1.5" strokeDasharray="4 4" />

          {/* Central Riser Tube & Bottom Distributor Basket */}
          <rect x="313" y="136" width="14" height="278" fill="#FFFFFF" stroke="#3B4953" strokeWidth="2.5" />
          <path d="M 304 412 L 336 412 L 332 434 L 308 434 Z" fill="#5A7863" />

          {/* Callout Lines & Labels */}
          {/* Hard Water In */}
          <text x="48" y="96" fill="#3B4953" fontFamily="DM Sans, sans-serif" fontSize="12" fontWeight="600">
            Hard Water In
          </text>
          <text x="48" y="136" fill="#51626D" fontFamily="IBM Plex Mono, monospace" fontSize="11">
            Ca²⁺ / Mg²⁺ (18–30 GPG)
          </text>

          {/* Softened Out */}
          <text x="444" y="96" fill="#45604D" fontFamily="DM Sans, sans-serif" fontSize="12" fontWeight="600">
            Softened Water Out
          </text>
          <text x="444" y="136" fill="#45604D" fontFamily="IBM Plex Mono, monospace" fontSize="11">
            &lt; 0.5 GPG Certified
          </text>

          {/* Resin Bed Callout */}
          <line x1="406" y1="305" x2="454" y2="305" stroke="#3B4953" strokeWidth="1.5" />
          <circle cx="406" cy="305" r="3.5" fill="#5A7863" />
          <text x="462" y="301" fill="#3B4953" fontFamily="DM Sans, sans-serif" fontSize="12" fontWeight="600">
            Cation Resin Bed
          </text>
          <text x="462" y="319" fill="#51626D" fontFamily="DM Sans, sans-serif" fontSize="11">
            10% cross-linked polymer
          </text>

          {/* Gravel Support Callout */}
          <line x1="406" y1="406" x2="454" y2="406" stroke="#3B4953" strokeWidth="1.5" />
          <circle cx="406" cy="406" r="3.5" fill="#3B4953" />
          <text x="462" y="402" fill="#3B4953" fontFamily="DM Sans, sans-serif" fontSize="12" fontWeight="600">
            Washed Quartz Gravel
          </text>
          <text x="462" y="420" fill="#51626D" fontFamily="DM Sans, sans-serif" fontSize="11">
            Uniform flow distribution
          </text>

          {/* Freeboard Callout Left */}
          <line x1="234" y1="210" x2="186" y2="210" stroke="#3B4953" strokeWidth="1.5" />
          <circle cx="234" cy="210" r="3.5" fill="#5A7863" />
          <text x="48" y="206" fill="#3B4953" fontFamily="DM Sans, sans-serif" fontSize="12" fontWeight="600">
            Backwash Freeboard
          </text>
          <text x="48" y="224" fill="#51626D" fontFamily="DM Sans, sans-serif" fontSize="11">
            40% bed expansion zone
          </text>

          {/* Riser Tube Left */}
          <line x1="313" y1="340" x2="186" y2="340" stroke="#3B4953" strokeWidth="1.5" />
          <circle cx="313" cy="340" r="3.5" fill="#3B4953" />
          <text x="48" y="336" fill="#3B4953" fontFamily="DM Sans, sans-serif" fontSize="12" fontWeight="600">
            Center Riser &amp; Basket
          </text>
          <text x="48" y="354" fill="#51626D" fontFamily="DM Sans, sans-serif" fontSize="11">
            0.008&quot; slotted screen
          </text>
        </svg>
      </div>
    );
  }

  if (type === 'valve-assembly') {
    return (
      <div
        className={`relative w-full h-full bg-[#3B4953] flex items-center justify-center overflow-hidden ${className}`}
        role="img"
        aria-label="Engineering schematic of a demand-metered softener control valve, piston stack, injector, and bypass manifold"
      >
        <svg
          viewBox="0 0 640 480"
          className="w-full h-full object-contain p-5"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern id="gridValve" width="32" height="32" patternUnits="userSpaceOnUse">
              <path
                d="M 32 0 L 0 0 0 32"
                fill="none"
                stroke="#90AB8B"
                strokeOpacity="0.14"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="640" height="480" fill="url(#gridValve)" />

          <text
            x="28"
            y="38"
            fill="#EBF4DD"
            fontFamily="Plus Jakarta Sans, sans-serif"
            fontSize="14"
            fontWeight="700"
          >
            Metered Control Head &amp; Seal Stack Architecture
          </text>
          <text
            x="28"
            y="58"
            fill="#90AB8B"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="11"
          >
            Clack WS1 · Fleck 5810 · Autotrol OEM Service Spec
          </text>

          {/* Main Valve Body */}
          <rect
            x="160"
            y="148"
            width="320"
            height="148"
            rx="16"
            fill="#2A353D"
            stroke="#90AB8B"
            strokeWidth="2.5"
          />

          {/* Piston Drive Motor Housing Left */}
          <rect
            x="92"
            y="176"
            width="68"
            height="92"
            rx="8"
            fill="#5A7863"
            stroke="#EBF4DD"
            strokeWidth="1.5"
          />
          <text
            x="104"
            y="226"
            fill="#FFFFFF"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="11"
            fontWeight="600"
          >
            DRIVE
          </text>

          {/* Internal Piston & Spacer Stack */}
          <rect x="190" y="198" width="215" height="48" rx="6" fill="#3B4953" stroke="#EBF4DD" strokeWidth="1.5" />
          {[215, 245, 275, 305, 335, 365].map((x) => (
            <rect key={x} x={x} y="194" width="10" height="56" rx="2" fill="#90AB8B" />
          ))}
          {/* Center Piston Rod */}
          <rect x="160" y="216" width="255" height="12" rx="4" fill="#EBF4DD" />

          {/* Brine Injector Assembly Top Right */}
          <rect x="424" y="168" width="40" height="54" rx="5" fill="#5A7863" stroke="#EBF4DD" strokeWidth="1.5" />
          <line x1="444" y1="168" x2="444" y2="112" stroke="#90AB8B" strokeWidth="4" />
          <line x1="444" y1="112" x2="544" y2="112" stroke="#90AB8B" strokeWidth="4" />

          {/* Turbine Flow Meter Right */}
          <rect x="480" y="196" width="76" height="52" rx="6" fill="#2A353D" stroke="#EBF4DD" strokeWidth="2" />
          <circle cx="518" cy="222" r="15" fill="none" stroke="#90AB8B" strokeWidth="2.5" strokeDasharray="6 4" />
          <circle cx="518" cy="222" r="4" fill="#EBF4DD" />

          {/* Tank Thread Collar Bottom */}
          <rect x="256" y="296" width="128" height="32" rx="4" fill="#5A7863" />
          <line x1="256" y1="306" x2="384" y2="306" stroke="#2A353D" strokeWidth="2" />
          <line x1="256" y1="316" x2="384" y2="316" stroke="#2A353D" strokeWidth="2" />

          {/* Drain Line Flow Control Bottom Left */}
          <path d="M 210 296 L 210 356 L 130 356" fill="none" stroke="#90AB8B" strokeWidth="4" />

          {/* Callouts */}
          <text x="454" y="98" fill="#EBF4DD" fontFamily="DM Sans, sans-serif" fontSize="12" fontWeight="600">
            Brine Draw Line
          </text>
          <text x="454" y="132" fill="#C5DAC1" fontFamily="IBM Plex Mono, monospace" fontSize="11">
            Venturi Injector &amp; Screen
          </text>

          <line x1="290" y1="194" x2="290" y2="114" stroke="#EBF4DD" strokeWidth="1.2" strokeDasharray="3 3" />
          <text x="195" y="102" fill="#EBF4DD" fontFamily="DM Sans, sans-serif" fontSize="12" fontWeight="600">
            OEM Piston &amp; Seal Stack
          </text>
          <text x="195" y="120" fill="#C5DAC1" fontFamily="DM Sans, sans-serif" fontSize="11">
            Zero-leak PTFE coated assembly
          </text>

          <text x="470" y="274" fill="#EBF4DD" fontFamily="DM Sans, sans-serif" fontSize="12" fontWeight="600">
            Hall-Effect Turbine
          </text>
          <text x="470" y="292" fill="#C5DAC1" fontFamily="IBM Plex Mono, monospace" fontSize="11">
            ±1.5% Flow Metering
          </text>

          <text x="44" y="384" fill="#EBF4DD" fontFamily="DM Sans, sans-serif" fontSize="12" fontWeight="600">
            Drain Line Flow Control
          </text>
          <text x="44" y="402" fill="#C5DAC1" fontFamily="IBM Plex Mono, monospace" fontSize="11">
            Calibrated Backwash GPM
          </text>

          <text x="234" y="360" fill="#EBF4DD" fontFamily="DM Sans, sans-serif" fontSize="12" fontWeight="600">
            2.5&quot;–4&quot; Tank Neck O-Ring Seal
          </text>
          <text x="234" y="378" fill="#C5DAC1" fontFamily="IBM Plex Mono, monospace" fontSize="11">
            Hydrostatic Rated 150 PSI Working
          </text>
        </svg>
      </div>
    );
  }

  // duplex-commercial
  return (
    <div
      className={`relative w-full h-full bg-[#F4F8EC] flex items-center justify-center overflow-hidden ${className}`}
      role="img"
      aria-label="Schematic of a commercial twin alternating duplex water softener system providing uninterrupted 24/7 softened water"
    >
      <svg
        viewBox="0 0 640 480"
        className="w-full h-full object-contain p-5"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="gridDuplex" width="32" height="32" patternUnits="userSpaceOnUse">
            <path
              d="M 32 0 L 0 0 0 32"
              fill="none"
              stroke="#90AB8B"
              strokeOpacity="0.22"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="640" height="480" fill="url(#gridDuplex)" />

        <text
          x="28"
          y="38"
          fill="#3B4953"
          fontFamily="Plus Jakarta Sans, sans-serif"
          fontSize="14"
          fontWeight="700"
        >
          Twin-Alternating Duplex Commercial Plant
        </text>
        <text
          x="28"
          y="58"
          fill="#51626D"
          fontFamily="IBM Plex Mono, monospace"
          fontSize="11"
        >
          Continuous 24/7 Softened Supply · Zero Regeneration Downtime
        </text>

        {/* Supply Header */}
        <path d="M 52 124 L 588 124" stroke="#3B4953" strokeWidth="6" strokeLinecap="round" />
        <line x1="176" y1="124" x2="176" y2="168" stroke="#3B4953" strokeWidth="6" />
        <line x1="344" y1="124" x2="344" y2="168" stroke="#3B4953" strokeWidth="6" />

        {/* Vessel A (Online) */}
        <rect x="136" y="168" width="80" height="32" rx="6" fill="#3B4953" />
        <rect
          x="120"
          y="200"
          width="112"
          height="208"
          rx="32"
          fill="#5A7863"
          stroke="#3B4953"
          strokeWidth="3"
        />
        <text x="148" y="294" fill="#FFFFFF" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="14" fontWeight="700">
          VESSEL A
        </text>
        <text x="144" y="316" fill="#EBF4DD" fontFamily="IBM Plex Mono, monospace" fontSize="11">
          IN SERVICE
        </text>
        <text x="148" y="336" fill="#EBF4DD" fontFamily="IBM Plex Mono, monospace" fontSize="11">
          72.0 GPM
        </text>

        {/* Vessel B (Standby/Regen) */}
        <rect x="304" y="168" width="80" height="32" rx="6" fill="#3B4953" />
        <rect
          x="288"
          y="200"
          width="112"
          height="208"
          rx="32"
          fill="#FFFFFF"
          stroke="#3B4953"
          strokeWidth="3"
        />
        <text x="316" y="294" fill="#3B4953" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="14" fontWeight="700">
          VESSEL B
        </text>
        <text x="312" y="316" fill="#5A7863" fontFamily="IBM Plex Mono, monospace" fontSize="11">
          STANDBY /
        </text>
        <text x="316" y="334" fill="#5A7863" fontFamily="IBM Plex Mono, monospace" fontSize="11">
          REGEN
        </text>

        {/* Brine Tank Right */}
        <rect
          x="456"
          y="240"
          width="124"
          height="168"
          rx="8"
          fill="#EBF4DD"
          stroke="#3B4953"
          strokeWidth="3"
        />
        <rect x="462" y="316" width="112" height="86" rx="4" fill="#90AB8B" fillOpacity="0.45" />
        <text x="478" y="282" fill="#3B4953" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="13" fontWeight="700">
          BRINE TANK
        </text>
        <text x="480" y="358" fill="#3B4953" fontFamily="IBM Plex Mono, monospace" fontSize="11">
          SATURATED
        </text>
        <text x="488" y="376" fill="#3B4953" fontFamily="IBM Plex Mono, monospace" fontSize="11">
          NA-CL BED
        </text>

        {/* Brine Transfer Line */}
        <path
          d="M 384 184 L 518 184 L 518 240"
          fill="none"
          stroke="#5A7863"
          strokeWidth="3"
          strokeDasharray="6 4"
        />

        {/* Labels */}
        <text x="52" y="108" fill="#3B4953" fontFamily="DM Sans, sans-serif" fontSize="12" fontWeight="600">
          2&quot; Raw Municipal Header
        </text>
        <text x="442" y="108" fill="#45604D" fontFamily="DM Sans, sans-serif" fontSize="12" fontWeight="600">
          Softened Boiler &amp; Suite Feed
        </text>
        <text x="120" y="444" fill="#51626D" fontFamily="IBM Plex Mono, monospace" fontSize="11">
          300,000 Grain Alternating Capacity · 0.2 GPG Verified Output
        </text>
      </svg>
    </div>
  );
};
