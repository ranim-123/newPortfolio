export function PixelAvatar() {
  return (
    <svg
      viewBox="0 0 240 280"
      className="pixel-svg block h-auto w-full select-none"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <pattern id="avatar-grid" width="18" height="18" patternUnits="userSpaceOnUse">
          <rect width="18" height="18" fill="#0A0A1A" />
          <rect y="17" width="18" height="1" fill="#17142E" />
          <rect x="17" width="1" height="18" fill="#17142E" />
        </pattern>
      </defs>

      <rect width="240" height="280" fill="#090915" />
      <rect width="240" height="280" fill="url(#avatar-grid)" />
      <rect y="228" width="240" height="52" fill="#070711" />
      <rect y="227" width="240" height="2" fill="#211C3D" />

      {/* Pixel stars */}
      <g className="twinkle">
        <rect x="25" y="36" width="3" height="3" fill="#C4A7FF" />
        <rect x="205" y="53" width="2" height="2" fill="#5EE7FF" />
        <rect x="190" y="148" width="2" height="2" fill="#FFD166" />
        <rect x="35" y="170" width="2" height="2" fill="#FF8AD8" />
      </g>
      <g className="twinkle" style={{ animationDelay: "1.2s" }}>
        <rect x="58" y="55" width="1" height="1" fill="#F4F1FF" />
        <rect x="184" y="96" width="1" height="1" fill="#C4A7FF" />
        <rect x="42" y="112" width="1" height="1" fill="#5EE7FF" />
        <rect x="213" y="184" width="2" height="2" fill="#F4F1FF" />
      </g>

      {/* Portal backdrop */}
      <rect x="47" y="31" width="146" height="8" fill="#1A1533" />
      <rect x="35" y="43" width="170" height="8" fill="#1A1533" />
      <rect x="27" y="55" width="186" height="12" fill="#1A1533" />
      <rect x="23" y="71" width="194" height="106" fill="#1A1533" />
      <rect x="31" y="177" width="178" height="14" fill="#1A1533" />
      <rect x="43" y="195" width="154" height="7" fill="#1A1533" />
      <rect x="53" y="39" width="134" height="150" fill="#24153B" opacity="0.65" />
      <rect x="71" y="55" width="98" height="129" fill="#3A1F59" opacity="0.32" />
      <rect x="87" y="70" width="66" height="100" fill="#5A2E79" opacity="0.18" />

      {/* Halo rays */}
      <g fill="#C4A7FF" opacity="0.35">
        <rect x="118" y="16" width="4" height="10" />
        <rect x="86" y="23" width="3" height="6" />
        <rect x="151" y="25" width="3" height="6" />
        <rect x="68" y="151" width="6" height="3" />
        <rect x="168" y="160" width="6" height="3" />
      </g>

      {/* Hooded body */}
      <rect x="42" y="223" width="156" height="57" fill="#2B1B4D" />
      <rect x="54" y="215" width="132" height="41" fill="#3D2668" />
      <rect x="62" y="212" width="116" height="29" fill="#513385" />
      <rect x="70" y="207" width="100" height="21" fill="#5D3E96" />
      <rect x="84" y="197" width="72" height="17" fill="#332057" />
      <rect x="94" y="201" width="52" height="9" fill="#2A1A48" />
      <rect x="63" y="236" width="114" height="44" fill="#3E2669" />
      <rect x="73" y="240" width="94" height="40" fill="#4B2F7D" />
      <rect x="101" y="227" width="38" height="53" fill="#56378F" opacity="0.55" />
      <rect x="88" y="249" width="64" height="31" fill="#3E276B" />
      <rect x="79" y="212" width="5" height="24" fill="#8F6AC7" opacity="0.55" />
      <rect x="157" y="214" width="5" height="23" fill="#22133D" />

      {/* Hood strings */}
      <rect x="103" y="217" width="3" height="27" fill="#D4C7F3" />
      <rect x="103" y="241" width="5" height="5" fill="#5EE7FF" />
      <rect x="134" y="217" width="3" height="20" fill="#D4C7F3" />
      <rect x="134" y="234" width="5" height="5" fill="#FF8AD8" />

      {/* Chest tag */}
      <rect x="146" y="252" width="20" height="14" fill="#19152D" stroke="#4D467D" />
      <rect x="151" y="257" width="4" height="2" fill="#5EE7FF" />
      <rect x="156" y="254" width="2" height="8" fill="#FF8AD8" />
      <rect x="160" y="257" width="3" height="2" fill="#F4F1FF" opacity="0.7" />

      {/* Neck */}
      <rect x="104" y="183" width="32" height="21" fill="#C88C68" />
      <rect x="108" y="195" width="24" height="10" fill="#B87C5D" />

      {/* Head */}
      <rect x="80" y="94" width="80" height="94" fill="#E8B18A" />
      <rect x="77" y="105" width="6" height="57" fill="#CF9673" />
      <rect x="158" y="103" width="5" height="60" fill="#CF9673" />
      <rect x="86" y="177" width="68" height="10" fill="#DDA17B" opacity="0.7" />
      <rect x="92" y="181" width="56" height="5" fill="#C88C68" />

      {/* Hair */}
      <rect x="76" y="78" width="88" height="20" fill="#24162F" />
      <rect x="71" y="91" width="14" height="45" fill="#24162F" />
      <rect x="157" y="89" width="15" height="48" fill="#24162F" />
      <rect x="85" y="82" width="46" height="10" fill="#36203F" />
      <rect x="126" y="77" width="28" height="8" fill="#4B2A56" />
      <rect x="80" y="97" width="14" height="8" fill="#24162F" />
      <rect x="147" y="95" width="18" height="7" fill="#24162F" />
      <rect x="94" y="91" width="20" height="5" fill="#4B2A56" />
      <rect x="133" y="89" width="12" height="4" fill="#5B3263" />
      <rect x="64" y="109" width="9" height="20" fill="#24162F" />
      <rect x="172" y="107" width="8" height="24" fill="#24162F" />

      {/* Headphones */}
      <rect x="79" y="64" width="82" height="6" fill="#17142A" />
      <rect x="90" y="59" width="60" height="7" fill="#292244" />
      <rect x="99" y="56" width="42" height="5" fill="#353059" />
      <rect x="67" y="106" width="16" height="34" fill="#17162B" />
      <rect x="71" y="110" width="8" height="25" fill="#5EE7FF" />
      <rect x="72" y="112" width="3" height="20" fill="#A8F5FF" />
      <rect x="157" y="106" width="16" height="34" fill="#17162B" />
      <rect x="161" y="110" width="8" height="25" fill="#5EE7FF" />
      <rect x="162" y="112" width="3" height="20" fill="#A8F5FF" />
      <rect x="65" y="116" width="4" height="11" fill="#FF8AD8" />
      <rect x="171" y="116" width="4" height="11" fill="#FF8AD8" />

      {/* Face */}
      <g className="sprite-blink">
        <rect x="97" y="127" width="11" height="6" fill="#1A1224" />
        <rect x="131" y="127" width="11" height="6" fill="#1A1224" />
        <rect x="99" y="127" width="4" height="2" fill="#F4F1FF" opacity="0.8" />
        <rect x="133" y="127" width="4" height="2" fill="#F4F1FF" opacity="0.8" />
      </g>
      <rect x="90" y="143" width="14" height="4" fill="#F29A9D" opacity="0.35" />
      <rect x="136" y="143" width="14" height="4" fill="#F29A9D" opacity="0.35" />
      <rect x="118" y="138" width="4" height="7" fill="#C88C68" />
      <rect x="121" y="145" width="3" height="2" fill="#B87C5D" />
      <rect x="108" y="156" width="21" height="5" fill="#9D5E52" />
      <rect x="104" y="154" width="4" height="3" fill="#9D5E52" />
      <rect x="129" y="154" width="4" height="3" fill="#9D5E52" />
      <rect x="112" y="161" width="13" height="2" fill="#C77C77" opacity="0.65" />

      {/* Rim light */}
      <rect x="158" y="113" width="3" height="39" fill="#FF8AD8" opacity="0.45" />
      <rect x="80" y="103" width="2" height="30" fill="#FFD7B9" opacity="0.45" />

      {/* Pixel sparkles around portrait */}
      <g className="float-slow">
        <rect x="193" y="126" width="13" height="13" fill="#0E0C1D" stroke="#3B7A8A" />
        <rect x="197" y="130" width="5" height="2" fill="#5EE7FF" />
        <rect x="197" y="133" width="4" height="2" fill="#67E8A5" />
      </g>
      <g className="float-delayed">
        <rect x="37" y="144" width="11" height="9" fill="#0E0C1D" stroke="#7A527E" />
        <rect x="40" y="147" width="5" height="3" fill="#FF8AD8" />
      </g>
      <g fill="#FF8AD8">
        <rect x="183" y="94" width="4" height="4" />
        <rect x="181" y="98" width="8" height="4" />
        <rect x="183" y="102" width="4" height="3" />
      </g>

      {/* Corner framing */}
      <rect x="8" y="8" width="18" height="2" fill="#4D467D" />
      <rect x="8" y="8" width="2" height="18" fill="#4D467D" />
      <rect x="214" y="270" width="18" height="2" fill="#4D467D" />
      <rect x="230" y="252" width="2" height="18" fill="#4D467D" />
      <rect x="10" y="270" width="7" height="2" fill="#2E2B50" />
      <rect x="221" y="10" width="2" height="7" fill="#2E2B50" />
    </svg>
  );
}
