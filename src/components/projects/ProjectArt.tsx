import type { ReactNode } from "react";
import type { ProjectArtVariant } from "@/types/project";
import { cn } from "@/lib/utils";

interface ProjectArtProps {
  variant: ProjectArtVariant;
  className?: string;
}

function ArtShell({ children }: { children: ReactNode }) {
  return (
    <>
      <rect width="360" height="200" fill="#070813" />
      <path
        d="M0 10H360M0 20H360M0 30H360M0 40H360M0 50H360M0 60H360M0 70H360M0 80H360M0 90H360M0 100H360M0 110H360M0 120H360M0 130H360M0 140H360M0 150H360M0 160H360M0 170H360M0 180H360M0 190H360"
        stroke="#1A1730"
        strokeWidth="1"
        opacity="0.55"
      />
      <path
        d="M10 0V200M20 0V200M30 0V200M40 0V200M50 0V200M60 0V200M70 0V200M80 0V200M90 0V200M100 0V200M110 0V200M120 0V200M130 0V200M140 0V200M150 0V200M160 0V200M170 0V200M180 0V200M190 0V200M200 0V200M210 0V200M220 0V200M230 0V200M240 0V200M250 0V200M260 0V200M270 0V200M280 0V200M290 0V200M300 0V200M310 0V200M320 0V200M330 0V200M340 0V200M350 0V200"
        stroke="#1A1730"
        strokeWidth="1"
        opacity="0.55"
      />
      {children}
      <rect x="4" y="4" width="10" height="10" fill="none" stroke="#5EE7FF" strokeWidth="2" />
      <rect x="346" y="186" width="10" height="10" fill="none" stroke="#5EE7FF" strokeWidth="2" />
    </>
  );
}

function ChatArt() {
  return (
    <ArtShell>
      <rect x="30" y="24" width="300" height="152" fill="#101124" stroke="#4D467D" strokeWidth="2" />
      <rect x="30" y="24" width="300" height="20" fill="#17182F" stroke="#4D467D" strokeWidth="2" />
      <rect x="40" y="31" width="6" height="6" fill="#FF8AD8" />
      <rect x="50" y="31" width="6" height="6" fill="#FFD166" />
      <rect x="60" y="31" width="6" height="6" fill="#67E8A5" />
      <rect x="78" y="31" width="84" height="6" fill="#2E2B50" />
      <rect x="48" y="58" width="126" height="35" fill="#17182F" stroke="#3F6F82" strokeWidth="1" />
      <rect x="55" y="66" width="62" height="3" fill="#5EE7FF" opacity="0.9" />
      <rect x="55" y="74" width="94" height="2" fill="#4A4770" />
      <rect x="55" y="80" width="72" height="2" fill="#4A4770" />
      <rect x="188" y="72" width="114" height="43" fill="#2A1D4D" stroke="#5F4B9B" strokeWidth="1" />
      <rect x="197" y="80" width="76" height="3" fill="#C4A7FF" />
      <rect x="197" y="88" width="90" height="2" fill="#827B9E" />
      <rect x="197" y="94" width="58" height="2" fill="#827B9E" />
      <rect x="48" y="112" width="154" height="36" fill="#17182F" stroke="#3F6F82" strokeWidth="1" />
      <rect x="55" y="120" width="78" height="3" fill="#67E8A5" />
      <rect x="55" y="128" width="112" height="2" fill="#4A4770" />
      <rect x="55" y="134" width="92" height="2" fill="#4A4770" />
      <rect x="214" y="132" width="88" height="34" fill="#0C2030" stroke="#2E6C7A" strokeWidth="1" />
      <rect x="222" y="140" width="50" height="3" fill="#5EE7FF" opacity="0.8" />
      <rect x="222" y="148" width="68" height="2" fill="#3B6F7A" />
      <rect x="222" y="154" width="31" height="2" fill="#3B6F7A" />
      <rect x="310" y="54" width="8" height="8" fill="#C4A7FF" className="twinkle" />
      <rect x="20" y="154" width="4" height="4" fill="#FFD166" opacity="0.7" />
    </ArtShell>
  );
}

function PortfolioArt() {
  return (
    <ArtShell>
      <rect x="28" y="24" width="304" height="152" fill="#101124" stroke="#4D467D" strokeWidth="2" />
      <rect x="28" y="24" width="304" height="22" fill="#17182F" stroke="#4D467D" strokeWidth="2" />
      <rect x="38" y="32" width="6" height="6" fill="#FF8AD8" />
      <rect x="48" y="32" width="6" height="6" fill="#FFD166" />
      <rect x="58" y="32" width="6" height="6" fill="#67E8A5" />
      <rect x="76" y="31" width="166" height="9" fill="#0A0B18" stroke="#2E2B50" />
      <rect x="84" y="34" width="60" height="3" fill="#5EE7FF" opacity="0.7" />
      <rect x="38" y="56" width="90" height="108" fill="#0B0C1A" stroke="#2E2B50" />
      <rect x="47" y="65" width="34" height="34" fill="#4B2F7C" />
      <rect x="54" y="72" width="20" height="20" fill="#E3AC84" />
      <rect x="54" y="72" width="20" height="8" fill="#23162F" />
      <rect x="86" y="70" width="32" height="3" fill="#C4A7FF" />
      <rect x="86" y="78" width="23" height="2" fill="#4A4770" />
      <rect x="47" y="108" width="70" height="2" fill="#3E3A63" />
      <rect x="47" y="114" width="54" height="2" fill="#3E3A63" />
      <rect x="47" y="120" width="63" height="2" fill="#3E3A63" />
      <rect x="47" y="140" width="28" height="10" fill="#5EE7FF" />
      <rect x="80" y="140" width="28" height="10" fill="#2E2B50" stroke="#5F4B9B" />
      <rect x="142" y="56" width="178" height="108" fill="#0A0B18" stroke="#2E2B50" />
      <rect x="154" y="68" width="76" height="6" fill="#C4A7FF" />
      <rect x="154" y="80" width="130" height="3" fill="#5F4B9B" />
      <rect x="154" y="88" width="102" height="3" fill="#2E2B50" />
      <rect x="154" y="104" width="44" height="12" fill="#5EE7FF" />
      <rect x="204" y="104" width="44" height="12" fill="#2A1D4D" stroke="#5F4B9B" />
      <rect x="154" y="128" width="74" height="25" fill="#17182F" stroke="#3F6F82" />
      <rect x="160" y="134" width="26" height="3" fill="#67E8A5" />
      <rect x="160" y="141" width="52" height="2" fill="#4A4770" />
      <rect x="236" y="128" width="74" height="25" fill="#17182F" stroke="#3F6F82" />
      <rect x="242" y="134" width="34" height="3" fill="#FF8AD8" />
      <rect x="242" y="141" width="46" height="2" fill="#4A4770" />
      <rect x="306" y="44" width="5" height="5" fill="#5EE7FF" opacity="0.8" />
      <rect x="18" y="62" width="4" height="4" fill="#C4A7FF" className="twinkle" />
    </ArtShell>
  );
}

function AudioArt() {
  const bars: Array<[number, number, string]> = [
    [48, 30, "#5EE7FF"],
    [52, 14, "#5EE7FF"],
    [56, 36, "#5EE7FF"],
    [60, 20, "#5EE7FF"],
    [64, 42, "#5EE7FF"],
    [68, 24, "#5EE7FF"],
    [72, 34, "#5EE7FF"],
    [76, 16, "#5EE7FF"],
    [80, 28, "#5EE7FF"],
    [84, 38, "#5EE7FF"],
    [88, 18, "#5EE7FF"],
    [92, 32, "#5EE7FF"],
    [96, 12, "#5EE7FF"],
  ];
  return (
    <ArtShell>
      <rect x="22" y="22" width="316" height="156" fill="#0E0F20" stroke="#4D467D" strokeWidth="2" />
      <rect x="22" y="22" width="316" height="22" fill="#17182F" stroke="#4D467D" strokeWidth="2" />
      <rect x="32" y="29" width="5" height="5" fill="#FF8AD8" />
      <rect x="41" y="29" width="5" height="5" fill="#FFD166" />
      <rect x="50" y="29" width="5" height="5" fill="#67E8A5" />
      <rect x="66" y="30" width="78" height="7" fill="#0A0B18" stroke="#2E2B50" />
      <rect x="72" y="32" width="30" height="3" fill="#5EE7FF" opacity="0.8" />
      <rect x="257" y="28" width="10" height="10" fill="#67E8A5" />
      <rect x="272" y="28" width="10" height="10" fill="#FFD166" />
      <rect x="287" y="28" width="10" height="10" fill="#FF8AD8" />
      <rect x="316" y="28" width="12" height="12" fill="#17182F" stroke="#5F4B9B" />
      <rect x="22" y="44" width="38" height="134" fill="#111225" stroke="#2E2B50" />
      <rect x="31" y="55" width="20" height="4" fill="#827B9E" />
      <rect x="31" y="65" width="20" height="3" fill="#3E3A63" />
      <rect x="31" y="78" width="16" height="3" fill="#3E3A63" />
      <rect x="31" y="91" width="20" height="3" fill="#5EE7FF" opacity="0.7" />
      <rect x="31" y="104" width="12" height="3" fill="#3E3A63" />
      <rect x="31" y="117" width="18" height="3" fill="#3E3A63" />
      <rect x="60" y="44" width="278" height="134" fill="#080915" />
      <rect x="60" y="44" width="278" height="15" fill="#17182F" opacity="0.8" />
      <rect x="68" y="49" width="24" height="3" fill="#827B9E" />
      <rect x="98" y="49" width="18" height="3" fill="#3E3A63" />
      <rect x="122" y="49" width="34" height="3" fill="#3E3A63" />
      <rect x="60" y="63" width="278" height="27" fill="#0D0F22" stroke="#24233F" />
      <rect x="68" y="69" width="34" height="14" fill="#133040" stroke="#2E6C7A" />
      <rect x="74" y="74" width="12" height="3" fill="#5EE7FF" />
      {bars.map(([x, height, color], index) => (
        <rect
          key={index}
          x={Number(x)}
          y={Number(63) + (30 - Number(height)) / 1.25}
          width="3"
          height={height}
          fill={color}
          opacity={0.9}
        />
      ))}
      <rect x="60" y="94" width="278" height="27" fill="#0D0F22" stroke="#24233F" />
      <rect x="68" y="100" width="46" height="14" fill="#2A1D4D" stroke="#5F4B9B" />
      <rect x="74" y="105" width="30" height="3" fill="#C4A7FF" />
      {Array.from({ length: 35 }).map((_, index) => (
        <rect
          key={`drums-${index}`}
          x={122 + index * 5}
          y={112 - ((index * 7) % 13)}
          width="3"
          height={8 + ((index * 5) % 12)}
          fill={index % 4 === 0 ? "#FF8AD8" : "#8B5CF6"}
          opacity="0.75"
        />
      ))}
      <rect x="60" y="125" width="278" height="27" fill="#0D0F22" stroke="#24233F" />
      <rect x="68" y="131" width="38" height="14" fill="#133040" stroke="#2E6C7A" />
      <rect x="74" y="136" width="24" height="3" fill="#67E8A5" />
      {Array.from({ length: 26 }).map((_, index) => (
        <rect
          key={`bass-${index}`}
          x={116 + index * 7}
          y={139 - ((index * 9) % 8)}
          width="4"
          height={5 + ((index * 3) % 9)}
          fill={index % 3 === 0 ? "#FFD166" : "#5EE7FF"}
          opacity="0.8"
        />
      ))}
      <rect x="60" y="156" width="278" height="12" fill="#111225" stroke="#24233F" />
      <rect x="68" y="160" width="28" height="3" fill="#3E3A63" />
      <rect x="102" y="160" width="52" height="3" fill="#3E3A63" />
      <rect x="160" y="160" width="40" height="3" fill="#3E3A63" />
      <rect x="208" y="160" width="34" height="3" fill="#5F4B9B" opacity="0.8" />
      <rect x="204" y="63" width="2" height="105" fill="#FF8AD8" opacity="0.9" />
      <rect x="202" y="60" width="6" height="5" fill="#FF8AD8" />
      <rect x="326" y="63" width="7" height="105" fill="#0A0B18" stroke="#24233F" />
      <rect x="328" y="120" width="3" height="35" fill="#67E8A5" />
      <rect x="328" y="98" width="3" height="18" fill="#FFD166" />
    </ArtShell>
  );
}

function BotArt() {
  return (
    <ArtShell>
      <rect x="52" y="30" width="108" height="37" fill="#17182F" stroke="#3F6F82" strokeWidth="1" />
      <rect x="60" y="38" width="54" height="3" fill="#5EE7FF" />
      <rect x="60" y="46" width="84" height="2" fill="#4A4770" />
      <rect x="60" y="52" width="66" height="2" fill="#4A4770" />
      <rect x="50" y="67" width="8" height="8" fill="#3F6F82" transform="rotate(45 54 71)" />
      <rect x="127" y="58" width="58" height="32" fill="#2A1D4D" stroke="#5F4B9B" strokeWidth="1" />
      <rect x="135" y="66" width="38" height="3" fill="#C4A7FF" />
      <rect x="135" y="74" width="28" height="2" fill="#827B9E" />
      <rect x="160" y="90" width="8" height="8" fill="#5F4B9B" transform="rotate(45 164 94)" />
      <rect x="160" y="100" width="12" height="7" fill="#5F4B9B" />
      <rect x="154" y="107" width="24" height="2" fill="#2E2B50" />
      <rect x="118" y="110" width="6" height="17" fill="#827B9E" />
      <rect x="128" y="102" width="112" height="70" fill="#17182F" stroke="#4D467D" strokeWidth="2" />
      <rect x="136" y="110" width="96" height="42" fill="#0A1722" stroke="#2E2B50" />
      <rect x="145" y="120" width="14" height="10" fill="#5EE7FF" />
      <rect x="166" y="120" width="14" height="10" fill="#5EE7FF" />
      <rect x="145" y="138" width="35" height="4" fill="#67E8A5" opacity="0.75" />
      <rect x="188" y="118" width="34" height="26" fill="#111225" stroke="#2E2B50" />
      <rect x="194" y="124" width="22" height="3" fill="#FF8AD8" />
      <rect x="194" y="131" width="14" height="2" fill="#827B9E" />
      <rect x="194" y="137" width="19" height="2" fill="#827B9E" />
      <rect x="146" y="160" width="76" height="20" fill="#111225" stroke="#2E2B50" />
      <rect x="154" y="167" width="18" height="6" fill="#5EE7FF" />
      <rect x="178" y="167" width="18" height="6" fill="#C4A7FF" />
      <rect x="202" y="167" width="12" height="6" fill="#67E8A5" />
      <rect x="130" y="172" width="108" height="8" fill="#1C1D38" stroke="#2E2B50" />
      <rect x="138" y="175" width="16" height="2" fill="#5EE7FF" opacity="0.6" />
      <rect x="158" y="175" width="16" height="2" fill="#5EE7FF" opacity="0.6" />
      <rect x="178" y="175" width="16" height="2" fill="#5EE7FF" opacity="0.6" />
      <rect x="198" y="175" width="16" height="2" fill="#5EE7FF" opacity="0.6" />
      <rect x="172" y="90" width="3" height="14" fill="#827B9E" />
      <rect x="166" y="83" width="15" height="8" fill="#FFD166" className="twinkle" />
      <rect x="250" y="22" width="74" height="32" fill="#17182F" stroke="#FFD166" strokeWidth="1" />
      <rect x="258" y="30" width="42" height="3" fill="#FFD166" />
      <rect x="258" y="38" width="56" height="2" fill="#827B9E" />
      <rect x="258" y="44" width="34" height="2" fill="#827B9E" />
      <rect x="316" y="51" width="8" height="8" fill="#FFD166" transform="rotate(45 320 55)" />
      <rect x="80" y="126" width="34" height="25" fill="#17182F" stroke="#3F6F82" strokeWidth="1" />
      <rect x="87" y="133" width="20" height="3" fill="#5EE7FF" />
      <rect x="87" y="140" width="13" height="2" fill="#4A4770" />
      <rect x="84" y="151" width="8" height="8" fill="#3F6F82" transform="rotate(45 88 155)" />
      <rect x="256" y="132" width="43" height="42" fill="#17182F" stroke="#4D467D" strokeWidth="1" />
      <rect x="264" y="140" width="27" height="3" fill="#67E8A5" />
      <rect x="264" y="148" width="20" height="2" fill="#4A4770" />
      <rect x="264" y="154" width="24" height="2" fill="#4A4770" />
      <rect x="264" y="160" width="14" height="2" fill="#4A4770" />
      <rect x="276" y="172" width="8" height="8" fill="#4D467D" transform="rotate(45 280 176)" />
    </ArtShell>
  );
}

function LicenseArt() {
  return (
    <ArtShell>
      <rect x="24" y="20" width="312" height="160" fill="#0E0F20" stroke="#4D467D" strokeWidth="2" />
      <rect x="24" y="20" width="312" height="20" fill="#17182F" stroke="#4D467D" strokeWidth="2" />
      <rect x="34" y="27" width="6" height="6" fill="#FF8AD8" />
      <rect x="44" y="27" width="6" height="6" fill="#FFD166" />
      <rect x="54" y="27" width="6" height="6" fill="#67E8A5" />
      <rect x="74" y="26" width="92" height="7" fill="#0A0B18" stroke="#2E2B50" />
      <rect x="82" y="28" width="44" height="3" fill="#5EE7FF" opacity="0.8" />

      {/* Licence document */}
      <rect x="46" y="50" width="158" height="116" fill="#101124" stroke="#5F4B9B" strokeWidth="2" />
      <rect x="58" y="62" width="74" height="5" fill="#C4A7FF" />
      <rect x="58" y="73" width="124" height="2" fill="#4A4770" />
      <rect x="58" y="79" width="100" height="2" fill="#4A4770" />
      <rect x="58" y="91" width="9" height="8" fill="#67E8A5" />
      <rect x="73" y="93" width="74" height="3" fill="#827B9E" />
      <rect x="58" y="105" width="9" height="8" fill="#67E8A5" />
      <rect x="73" y="107" width="58" height="3" fill="#827B9E" />
      <rect x="58" y="119" width="9" height="8" fill="#5EE7FF" />
      <rect x="73" y="121" width="88" height="3" fill="#827B9E" />
      <rect x="58" y="137" width="42" height="15" fill="#2A1D4D" stroke="#5F4B9B" />
      <rect x="66" y="143" width="26" height="3" fill="#C4A7FF" />
      <rect x="108" y="137" width="42" height="15" fill="#133040" stroke="#2E6C7A" />
      <rect x="116" y="143" width="26" height="3" fill="#5EE7FF" />

      {/* Seal / shield */}
      <rect x="214" y="54" width="88" height="88" fill="#17182F" stroke="#4D467D" strokeWidth="2" />
      <polygon
        points="258,62 290,74 286,108 258,128 230,108 226,74"
        fill="#2A1D4D"
        stroke="#5EE7FF"
        strokeWidth="2"
      />
      <rect x="252" y="80" width="12" height="8" fill="#67E8A5" />
      <rect x="246" y="88" width="10" height="9" fill="#67E8A5" />
      <rect x="260" y="88" width="10" height="9" fill="#67E8A5" />
      <rect x="252" y="97" width="12" height="10" fill="#67E8A5" />
      <rect x="256" y="107" width="4" height="8" fill="#67E8A5" />
      <rect x="238" y="66" width="4" height="4" fill="#FFD166" className="twinkle" />

      {/* Branch rail */}
      <rect x="212" y="154" width="112" height="3" fill="#2E2B50" />
      <rect x="224" y="145" width="3" height="18" fill="#5EE7FF" />
      <rect x="258" y="145" width="3" height="18" fill="#C4A7FF" />
      <rect x="294" y="145" width="3" height="18" fill="#FF8AD8" />
      <rect x="218" y="139" width="15" height="9" fill="#133040" stroke="#2E6C7A" />
      <rect x="252" y="139" width="15" height="9" fill="#2A1D4D" stroke="#5F4B9B" />
      <rect x="288" y="139" width="15" height="9" fill="#3A1D3D" stroke="#8A4A78" />
      <rect x="312" y="60" width="4" height="4" fill="#C4A7FF" />
    </ArtShell>
  );
}

function PharmaArt() {
  return (
    <ArtShell>
      <rect x="22" y="22" width="316" height="156" fill="#0E0F20" stroke="#4D467D" strokeWidth="2" />
      <rect x="22" y="22" width="316" height="20" fill="#17182F" stroke="#4D467D" strokeWidth="2" />
      <rect x="32" y="29" width="6" height="6" fill="#FF8AD8" />
      <rect x="42" y="29" width="6" height="6" fill="#FFD166" />
      <rect x="52" y="29" width="6" height="6" fill="#67E8A5" />
      <rect x="72" y="28" width="98" height="7" fill="#0A0B18" stroke="#2E2B50" />
      <rect x="80" y="30" width="54" height="3" fill="#67E8A5" opacity="0.8" />

      {/* Source document */}
      <rect x="38" y="58" width="118" height="104" fill="#101124" stroke="#3F6F82" strokeWidth="2" />
      <rect x="50" y="70" width="58" height="4" fill="#5EE7FF" />
      <rect x="50" y="80" width="92" height="2" fill="#4A4770" />
      <rect x="50" y="86" width="74" height="2" fill="#4A4770" />
      <rect x="50" y="98" width="18" height="18" fill="#133040" stroke="#2E6C7A" />
      <rect x="55" y="103" width="8" height="3" fill="#67E8A5" />
      <rect x="55" y="108" width="8" height="3" fill="#67E8A5" />
      <rect x="76" y="100" width="66" height="2" fill="#827B9E" />
      <rect x="76" y="106" width="52" height="2" fill="#827B9E" />
      <rect x="50" y="124" width="92" height="2" fill="#4A4770" />
      <rect x="50" y="130" width="68" height="2" fill="#4A4770" />
      <rect x="50" y="142" width="34" height="10" fill="#2A1D4D" stroke="#5F4B9B" />
      <rect x="56" y="146" width="22" height="2" fill="#C4A7FF" />

      {/* Capsule */}
      <g transform="rotate(-24 224 102)">
        <rect x="160" y="76" width="128" height="52" fill="#101124" stroke="#5EE7FF" strokeWidth="2" />
        <rect x="162" y="78" width="62" height="48" fill="#67E8A5" />
        <rect x="224" y="78" width="62" height="48" fill="#5EE7FF" />
        <rect x="166" y="84" width="48" height="5" fill="#B9FFD9" opacity="0.8" />
        <rect x="166" y="93" width="30" height="3" fill="#3A8B6D" opacity="0.7" />
        <rect x="230" y="112" width="44" height="4" fill="#0C6B82" opacity="0.65" />
        <rect x="222" y="76" width="4" height="52" fill="#F4F1FF" opacity="0.8" />
      </g>

      {/* Cross badge */}
      <rect x="252" y="48" width="62" height="62" fill="#17182F" stroke="#67E8A5" strokeWidth="2" />
      <rect x="276" y="58" width="14" height="42" fill="#67E8A5" />
      <rect x="262" y="72" width="42" height="14" fill="#67E8A5" />
      <rect x="280" y="62" width="6" height="12" fill="#B9FFD9" />
      <rect x="266" y="76" width="12" height="6" fill="#B9FFD9" />

      {/* Citation nodes */}
      <rect x="168" y="146" width="8" height="8" fill="#5EE7FF" />
      <rect x="182" y="146" width="8" height="8" fill="#C4A7FF" />
      <rect x="196" y="146" width="8" height="8" fill="#FFD166" />
      <rect x="210" y="146" width="8" height="8" fill="#FF8AD8" />
      <rect x="224" y="150" width="46" height="3" fill="#2E2B50" />
      <rect x="276" y="144" width="8" height="12" fill="#133040" stroke="#2E6C7A" />
      <rect x="292" y="144" width="8" height="12" fill="#2A1D4D" stroke="#5F4B9B" />
      <rect x="308" y="144" width="8" height="12" fill="#3A1D3D" stroke="#8A4A78" />
      <rect x="318" y="58" width="4" height="4" fill="#5EE7FF" className="twinkle" />
    </ArtShell>
  );
}

function EventArt() {
  return (
    <ArtShell>
      <rect x="24" y="20" width="312" height="160" fill="#0E0F20" stroke="#4D467D" strokeWidth="2" />
      <rect x="24" y="20" width="312" height="20" fill="#17182F" stroke="#4D467D" strokeWidth="2" />
      <rect x="34" y="27" width="6" height="6" fill="#FF8AD8" />
      <rect x="44" y="27" width="6" height="6" fill="#FFD166" />
      <rect x="54" y="27" width="6" height="6" fill="#67E8A5" />
      <rect x="74" y="26" width="92" height="7" fill="#0A0B18" stroke="#2E2B50" />
      <rect x="82" y="28" width="42" height="3" fill="#FFD166" opacity="0.8" />

      {/* Calendar */}
      <rect x="38" y="50" width="176" height="126" fill="#101124" stroke="#5F4B9B" strokeWidth="2" />
      <rect x="38" y="50" width="176" height="20" fill="#2A1D4D" />
      <rect x="48" y="56" width="52" height="4" fill="#C4A7FF" />
      <rect x="172" y="56" width="30" height="4" fill="#827B9E" />
      <g fill="#3E3A63">
        <rect x="50" y="82" width="20" height="14" />
        <rect x="76" y="82" width="20" height="14" />
        <rect x="102" y="82" width="20" height="14" />
        <rect x="128" y="82" width="20" height="14" />
        <rect x="154" y="82" width="20" height="14" />
        <rect x="180" y="82" width="20" height="14" />
        <rect x="50" y="102" width="20" height="14" />
        <rect x="76" y="102" width="20" height="14" />
        <rect x="102" y="102" width="20" height="14" />
        <rect x="128" y="102" width="20" height="14" />
        <rect x="154" y="102" width="20" height="14" />
        <rect x="180" y="102" width="20" height="14" />
        <rect x="50" y="122" width="20" height="14" />
        <rect x="76" y="122" width="20" height="14" />
        <rect x="128" y="122" width="20" height="14" />
        <rect x="154" y="122" width="20" height="14" />
        <rect x="180" y="122" width="20" height="14" />
        <rect x="50" y="142" width="20" height="14" />
        <rect x="76" y="142" width="20" height="14" />
        <rect x="102" y="142" width="20" height="14" />
        <rect x="154" y="142" width="20" height="14" />
        <rect x="180" y="142" width="20" height="14" />
      </g>
      <rect x="102" y="122" width="20" height="14" fill="#FFD166" />
      <rect x="105" y="126" width="14" height="3" fill="#5C3D00" />
      <rect x="128" y="142" width="20" height="14" fill="#5EE7FF" />
      <rect x="132" y="146" width="12" height="3" fill="#05323D" />

      {/* Ticket */}
      <rect x="230" y="52" width="88" height="58" fill="#2A1D4D" stroke="#FF8AD8" strokeWidth="2" />
      <rect x="240" y="62" width="46" height="4" fill="#FF8AD8" />
      <rect x="240" y="72" width="64" height="2" fill="#827B9E" />
      <rect x="240" y="78" width="42" height="2" fill="#827B9E" />
      <rect x="240" y="90" width="24" height="9" fill="#FFD166" />
      <g fill="#0E0F20">
        <rect x="230" y="72" width="4" height="4" />
        <rect x="230" y="86" width="4" height="4" />
        <rect x="314" y="72" width="4" height="4" />
        <rect x="314" y="86" width="4" height="4" />
      </g>
      <rect x="296" y="62" width="10" height="38" fill="#17182F" stroke="#5F4B9B" />

      {/* Stage lights */}
      <polygon points="230,126 214,170 246,170" fill="#FFD166" opacity="0.12" />
      <polygon points="270,126 254,170 286,170" fill="#5EE7FF" opacity="0.12" />
      <polygon points="310,126 294,170 326,170" fill="#FF8AD8" opacity="0.12" />
      <rect x="226" y="122" width="10" height="6" fill="#FFD166" />
      <rect x="266" y="122" width="10" height="6" fill="#5EE7FF" />
      <rect x="306" y="122" width="10" height="6" fill="#FF8AD8" />
      <rect x="230" y="140" width="88" height="3" fill="#2E2B50" />
      <rect x="238" y="150" width="12" height="18" fill="#3E3A63" />
      <rect x="262" y="144" width="12" height="24" fill="#4A4770" />
      <rect x="286" y="150" width="12" height="18" fill="#3E3A63" />
      <rect x="304" y="60" width="4" height="4" fill="#C4A7FF" className="twinkle" />
    </ArtShell>
  );
}

export function ProjectArt({ variant, className }: ProjectArtProps) {
  return (
    <svg
      viewBox="0 0 360 200"
      className={cn("pixel-svg quest-art block h-auto w-full select-none", className)}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      focusable="false"
    >
      {variant === "chat" ? <ChatArt /> : null}
      {variant === "portfolio" ? <PortfolioArt /> : null}
      {variant === "audio" ? <AudioArt /> : null}
      {variant === "bot" ? <BotArt /> : null}
      {variant === "license" ? <LicenseArt /> : null}
      {variant === "pharma" ? <PharmaArt /> : null}
      {variant === "event" ? <EventArt /> : null}
    </svg>
  );
}
