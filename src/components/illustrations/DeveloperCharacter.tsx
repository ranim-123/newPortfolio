export function DeveloperCharacter() {
  return (
    <g className="sprite-bob" aria-hidden="true">
      {/* Ground shadow */}
      <rect x="250" y="230" width="82" height="8" fill="#05050F" opacity="0.6" />
      <rect x="262" y="227" width="58" height="3" fill="#100C1C" opacity="0.8" />

      {/* Legs and shoes */}
      <rect x="266" y="194" width="20" height="31" fill="#18152C" />
      <rect x="289" y="194" width="20" height="31" fill="#1D1938" />
      <rect x="266" y="215" width="20" height="8" fill="#131022" />
      <rect x="289" y="215" width="20" height="8" fill="#17132A" />
      <rect x="261" y="222" width="27" height="10" fill="#0B0915" />
      <rect x="287" y="222" width="27" height="10" fill="#0E0B1B" />
      <rect x="262" y="223" width="8" height="3" fill="#5EE7FF" opacity="0.55" />
      <rect x="301" y="223" width="8" height="3" fill="#FF8AD8" opacity="0.45" />

      {/* Hoodie body */}
      <rect x="256" y="147" width="54" height="53" fill="#3C2767" />
      <rect x="260" y="150" width="46" height="44" fill="#53358A" />
      <rect x="263" y="151" width="8" height="38" fill="#6842A8" opacity="0.65" />
      <rect x="295" y="153" width="7" height="34" fill="#2D1C50" opacity="0.8" />
      <rect x="261" y="182" width="44" height="16" fill="#432A73" />
      <rect x="268" y="186" width="30" height="8" fill="#392362" />
      <rect x="276" y="156" width="3" height="15" fill="#C6B6E9" />
      <rect x="291" y="156" width="3" height="15" fill="#C6B6E9" />
      <rect x="276" y="171" width="4" height="4" fill="#5EE7FF" />
      <rect x="290" y="171" width="4" height="4" fill="#5EE7FF" />

      {/* Left arm tucked into pocket */}
      <rect x="247" y="153" width="14" height="35" fill="#34205B" />
      <rect x="250" y="157" width="8" height="25" fill="#4B2F7C" />
      <rect x="250" y="183" width="11" height="8" fill="#E0A57D" />
      <rect x="250" y="189" width="10" height="3" fill="#C48661" />

      {/* Collar */}
      <rect x="265" y="145" width="13" height="6" fill="#291A48" />
      <rect x="286" y="145" width="13" height="6" fill="#291A48" />
      <rect x="276" y="144" width="14" height="7" fill="#B87F5F" />

      {/* Head */}
      <rect x="263" y="115" width="38" height="31" fill="#E3AC84" />
      <rect x="260" y="119" width="4" height="17" fill="#C78E6C" />
      <rect x="301" y="120" width="3" height="15" fill="#C78E6C" />
      <rect x="267" y="139" width="29" height="5" fill="#D79B74" opacity="0.7" />

      {/* Hair */}
      <rect x="260" y="108" width="44" height="12" fill="#23162F" />
      <rect x="257" y="114" width="9" height="20" fill="#23162F" />
      <rect x="301" y="114" width="7" height="19" fill="#23162F" />
      <rect x="266" y="109" width="18" height="6" fill="#392145" />
      <rect x="287" y="108" width="10" height="4" fill="#4A2A56" />
      <rect x="263" y="118" width="7" height="4" fill="#23162F" />
      <rect x="290" y="116" width="9" height="3" fill="#23162F" />
      <rect x="270" y="121" width="6" height="3" fill="#4A2A56" />

      {/* Headphones */}
      <rect x="261" y="104" width="42" height="5" fill="#18152B" />
      <rect x="268" y="101" width="28" height="5" fill="#252044" />
      <rect x="259" y="124" width="9" height="18" fill="#17162C" />
      <rect x="261" y="126" width="5" height="14" fill="#5EE7FF" />
      <rect x="297" y="124" width="9" height="18" fill="#17162C" />
      <rect x="299" y="126" width="5" height="14" fill="#5EE7FF" />
      <rect x="258" y="130" width="3" height="7" fill="#FF8AD8" />
      <rect x="304" y="130" width="3" height="7" fill="#FF8AD8" />

      {/* Face */}
      <g className="sprite-blink">
        <rect x="269" y="131" width="5" height="3" fill="#1A1223" />
        <rect x="289" y="131" width="5" height="3" fill="#1A1223" />
      </g>
      <rect x="267" y="137" width="5" height="2" fill="#F29A9D" opacity="0.55" />
      <rect x="291" y="137" width="5" height="2" fill="#F29A9D" opacity="0.55" />
      <rect x="279" y="138" width="6" height="2" fill="#9D5E52" />
      <rect x="280" y="140" width="4" height="1" fill="#9D5E52" />

      {/* Raised waving arm */}
      <g className="sprite-wave">
        <rect x="299" y="150" width="15" height="13" fill="#34205B" />
        <rect x="305" y="148" width="13" height="12" fill="#53358A" />
        <rect x="310" y="137" width="12" height="15" fill="#4B2F7C" />
        <rect x="313" y="139" width="7" height="9" fill="#6842A8" />
        <rect x="315" y="124" width="11" height="16" fill="#E0A57D" />
        <rect x="316" y="121" width="3" height="7" fill="#E0A57D" />
        <rect x="321" y="122" width="3" height="6" fill="#E0A57D" />
        <rect x="325" y="126" width="2" height="11" fill="#D79B74" />
        <rect x="315" y="124" width="8" height="3" fill="#F0BE98" />
        <rect x="316" y="138" width="9" height="3" fill="#C48661" />
        <rect x="315" y="124" width="2" height="11" fill="#FFD166" opacity="0.55" />
      </g>

      {/* Tiny floating code tag */}
      <g className="float-delayed">
        <rect x="329" y="105" width="23" height="14" fill="#101124" stroke="#3F6F82" />
        <rect x="333" y="110" width="7" height="2" fill="#5EE7FF" />
        <rect x="342" y="110" width="5" height="2" fill="#FF8AD8" />
        <rect x="333" y="114" width="11" height="2" fill="#67E8A5" opacity="0.8" />
      </g>
    </g>
  );
}
