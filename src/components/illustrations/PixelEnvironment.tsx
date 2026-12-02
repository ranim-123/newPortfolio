import { DeveloperCharacter } from "@/components/illustrations/DeveloperCharacter";

export function PixelEnvironment() {
  return (
    <svg
      viewBox="0 0 360 260"
      className="pixel-svg block h-auto w-full select-none"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <pattern
          id="ranim-wall-grid"
          width="24"
          height="24"
          patternUnits="userSpaceOnUse"
        >
          <rect width="24" height="24" fill="#0C0C1E" />
          <rect y="23" width="24" height="1" fill="#13122A" />
          <rect x="23" width="1" height="24" fill="#13122A" />
          <rect x="4" y="4" width="1" height="1" fill="#242047" opacity="0.6" />
        </pattern>
        <pattern
          id="ranim-floor-grid"
          width="30"
          height="14"
          patternUnits="userSpaceOnUse"
        >
          <rect width="30" height="14" fill="#090913" />
          <rect y="13" width="30" height="1" fill="#151326" />
          <rect x="14" width="1" height="14" fill="#11101F" />
        </pattern>
      </defs>

      {/* Room shell */}
      <rect width="360" height="260" fill="#070711" />
      <rect width="360" height="217" fill="url(#ranim-wall-grid)" />
      <rect y="217" width="360" height="43" fill="url(#ranim-floor-grid)" />
      <rect x="0" y="214" width="360" height="4" fill="#1D1936" />
      <rect x="0" y="213" width="360" height="1" fill="#332C59" />

      {/* Ambient wall stains and texture */}
      <rect x="156" y="44" width="2" height="2" fill="#262046" />
      <rect x="188" y="61" width="1" height="1" fill="#2A2450" />
      <rect x="301" y="133" width="2" height="2" fill="#1E1A38" />
      <rect x="148" y="154" width="1" height="1" fill="#2B2450" />
      <rect x="226" y="76" width="1" height="1" fill="#302857" />
      <rect x="49" y="154" width="1" height="1" fill="#2A2448" />

      {/* Hanging lamp */}
      <rect x="202" width="2" height="24" fill="#2B254A" />
      <rect x="194" y="24" width="18" height="5" fill="#3C3464" />
      <rect x="197" y="29" width="12" height="3" fill="#FFD166" />
      <rect x="200" y="32" width="6" height="2" fill="#FFE5A3" />
      <polygon
        points="204,34 216,172 184,172"
        fill="#FFD166"
        opacity="0.035"
      />
      <rect x="188" y="170" width="36" height="3" fill="#FFD166" opacity="0.06" />

      {/* Window */}
      <rect x="16" y="20" width="108" height="106" fill="#2C284C" />
      <rect x="20" y="24" width="100" height="98" fill="#071326" />
      <rect x="20" y="24" width="100" height="36" fill="#0A1B36" />
      <rect x="20" y="60" width="100" height="30" fill="#08162C" />
      <rect x="20" y="90" width="100" height="32" fill="#061020" />

      {/* Pixel stars */}
      <g className="twinkle">
        <rect x="31" y="35" width="2" height="2" fill="#C4A7FF" />
        <rect x="52" y="47" width="1" height="1" fill="#F4F1FF" />
        <rect x="42" y="73" width="2" height="2" fill="#5EE7FF" />
        <rect x="111" y="37" width="1" height="1" fill="#F4F1FF" />
      </g>
      <g className="twinkle" style={{ animationDelay: "1.4s" }}>
        <rect x="36" y="58" width="1" height="1" fill="#F4F1FF" />
        <rect x="62" y="31" width="2" height="2" fill="#FFD166" opacity="0.8" />
        <rect x="101" y="70" width="2" height="2" fill="#C4A7FF" />
        <rect x="87" y="52" width="1" height="1" fill="#5EE7FF" />
      </g>

      {/* Crescent moon */}
      <rect x="94" y="35" width="15" height="3" fill="#FFE5A3" />
      <rect x="90" y="38" width="22" height="4" fill="#FFE5A3" />
      <rect x="88" y="42" width="26" height="13" fill="#FFE5A3" />
      <rect x="90" y="55" width="22" height="4" fill="#FFE5A3" />
      <rect x="94" y="59" width="15" height="3" fill="#FFF3C4" />
      <rect x="101" y="39" width="17" height="4" fill="#0A1B36" />
      <rect x="100" y="43" width="19" height="11" fill="#0A1B36" />
      <rect x="102" y="54" width="16" height="4" fill="#0A1B36" />
      <rect x="105" y="58" width="12" height="3" fill="#0A1B36" />
      <rect x="90" y="43" width="3" height="10" fill="#FFF3C4" opacity="0.6" />

      {/* Distant city */}
      <g fill="#0F2035">
        <rect x="23" y="101" width="12" height="21" />
        <rect x="37" y="93" width="9" height="29" />
        <rect x="48" y="105" width="14" height="17" />
        <rect x="64" y="97" width="8" height="25" />
        <rect x="86" y="102" width="11" height="20" />
        <rect x="99" y="95" width="8" height="27" />
        <rect x="109" y="106" width="9" height="16" />
      </g>
      <g fill="#FFD166" opacity="0.4">
        <rect x="39" y="98" width="2" height="2" />
        <rect x="44" y="104" width="1" height="1" />
        <rect x="66" y="103" width="2" height="2" />
        <rect x="90" y="109" width="1" height="1" />
        <rect x="102" y="101" width="2" height="2" />
        <rect x="112" y="111" width="1" height="1" />
      </g>

      {/* Window frame crossbars */}
      <rect x="68" y="24" width="4" height="98" fill="#2C284C" />
      <rect x="20" y="76" width="100" height="4" fill="#2C284C" />
      <rect x="68" y="24" width="1" height="98" fill="#484071" opacity="0.45" />
      <rect x="20" y="76" width="100" height="1" fill="#484071" opacity="0.45" />
      <rect x="14" y="120" width="112" height="7" fill="#3A3463" />
      <rect x="20" y="127" width="100" height="3" fill="#19162D" />

      {/* Tiny plant on windowsill */}
      <rect x="109" y="114" width="9" height="7" fill="#342F5A" />
      <rect x="106" y="108" width="5" height="8" fill="#2D7C63" />
      <rect x="116" y="109" width="5" height="7" fill="#348D6D" />
      <rect x="112" y="104" width="4" height="8" fill="#43A87C" />

      {/* Wall poster */}
      <rect x="255" y="23" width="66" height="61" fill="#2C274B" />
      <rect x="260" y="28" width="56" height="51" fill="#0D0B1D" />
      <rect x="264" y="32" width="48" height="43" fill="#17102B" />
      <rect x="277" y="38" width="16" height="16" fill="#FFB86B" />
      <rect x="281" y="34" width="8" height="4" fill="#FFD166" />
      <rect x="264" y="54" width="48" height="21" fill="#221439" />
      <polygon points="264,71 281,48 292,63 301,54 312,75" fill="#41215B" />
      <polygon points="264,75 279,60 291,75" fill="#2D1748" />
      <polygon points="285,75 300,58 313,75" fill="#1F1037" />
      <rect x="270" y="34" width="3" height="3" fill="#5EE7FF" opacity="0.75" />
      <rect x="302" y="38" width="2" height="2" fill="#C4A7FF" />
      <rect x="255" y="23" width="4" height="4" fill="#4D467D" />
      <rect x="317" y="23" width="4" height="4" fill="#4D467D" />
      <rect x="255" y="80" width="4" height="4" fill="#4D467D" />
      <rect x="317" y="80" width="4" height="4" fill="#4D467D" />

      {/* Shelf */}
      <rect x="249" y="104" width="82" height="5" fill="#3B3362" />
      <rect x="252" y="109" width="76" height="3" fill="#19152B" />
      <rect x="249" y="104" width="82" height="1" fill="#585086" />

      {/* Shelf books */}
      <rect x="254" y="91" width="7" height="13" fill="#5B3B8F" />
      <rect x="262" y="95" width="6" height="9" fill="#E76AA9" />
      <rect x="269" y="88" width="8" height="16" fill="#2E6C7A" />
      <rect x="278" y="94" width="4" height="10" fill="#C7A46B" />

      {/* Potion bottle */}
      <rect x="289" y="93" width="8" height="11" fill="#22203D" />
      <rect x="291" y="89" width="4" height="5" fill="#9CA8D4" />
      <rect x="290" y="97" width="6" height="6" fill="#67E8A5" />
      <rect x="291" y="90" width="2" height="2" fill="#C4A7FF" />

      {/* Trophy */}
      <rect x="307" y="89" width="12" height="4" fill="#FFD166" />
      <rect x="310" y="93" width="6" height="6" fill="#D5A738" />
      <rect x="308" y="99" width="10" height="3" fill="#8F6B1F" />
      <rect x="305" y="102" width="16" height="2" fill="#3B3362" />
      <rect x="305" y="91" width="3" height="4" fill="#FFD166" />
      <rect x="318" y="91" width="3" height="4" fill="#FFD166" />

      {/* Extra wall pixel details */}
      <rect x="166" y="30" width="2" height="2" fill="#3A2F60" />
      <rect x="182" y="42" width="1" height="1" fill="#5EE7FF" opacity="0.5" />
      <rect x="231" y="152" width="3" height="3" fill="#1C1834" />
      <rect x="147" y="58" width="2" height="2" fill="#2D274F" />

      {/* Rug */}
      <rect x="30" y="219" width="314" height="29" fill="#140D21" />
      <rect x="39" y="223" width="296" height="22" fill="#26132F" />
      <rect x="48" y="226" width="278" height="16" fill="#381C44" />
      <rect x="62" y="229" width="250" height="10" fill="#492350" />
      <rect x="82" y="232" width="210" height="5" fill="#5D2C62" opacity="0.8" />
      <g fill="#FF8AD8" opacity="0.44">
        <rect x="48" y="226" width="8" height="2" />
        <rect x="72" y="226" width="4" height="2" />
        <rect x="98" y="226" width="12" height="2" />
        <rect x="134" y="226" width="6" height="2" />
        <rect x="168" y="226" width="10" height="2" />
        <rect x="204" y="226" width="4" height="2" />
        <rect x="232" y="226" width="12" height="2" />
        <rect x="270" y="226" width="6" height="2" />
        <rect x="300" y="226" width="10" height="2" />
      </g>
      <g fill="#C4A7FF" opacity="0.24">
        <rect x="60" y="239" width="10" height="2" />
        <rect x="96" y="239" width="4" height="2" />
        <rect x="144" y="239" width="8" height="2" />
        <rect x="198" y="239" width="12" height="2" />
        <rect x="250" y="239" width="5" height="2" />
        <rect x="288" y="239" width="9" height="2" />
      </g>

      {/* Desk shadow */}
      <rect x="38" y="194" width="216" height="8" fill="#040409" opacity="0.55" />
      <rect x="49" y="202" width="8" height="39" fill="#24142F" />
      <rect x="232" y="202" width="8" height="39" fill="#24142F" />
      <rect x="55" y="233" width="182" height="4" fill="#1B1026" opacity="0.5" />

      {/* Desk */}
      <rect x="32" y="180" width="220" height="10" fill="#4B2B61" />
      <rect x="32" y="180" width="220" height="3" fill="#754B88" />
      <rect x="32" y="189" width="220" height="8" fill="#2C193D" />
      <rect x="38" y="197" width="208" height="3" fill="#1A0F27" />
      <rect x="228" y="190" width="22" height="25" fill="#221333" />
      <rect x="232" y="193" width="14" height="4" fill="#39224A" />
      <rect x="232" y="199" width="14" height="4" fill="#39224A" />
      <rect x="233" y="203" width="4" height="2" fill="#FFD166" opacity="0.55" />
      <rect x="233" y="197" width="4" height="2" fill="#5EE7FF" opacity="0.45" />

      {/* Book stack */}
      <rect x="38" y="173" width="18" height="5" fill="#E76AA9" />
      <rect x="40" y="168" width="15" height="5" fill="#4B3C86" />
      <rect x="37" y="164" width="19" height="4" fill="#D9A95A" />
      <rect x="44" y="165" width="5" height="1" fill="#FFF3C4" opacity="0.6" />

      {/* Monitor */}
      <rect x="62" y="102" width="98" height="8" fill="#141225" />
      <rect x="66" y="110" width="90" height="68" fill="#1A172D" />
      <rect x="72" y="116" width="78" height="52" fill="#05111B" />
      <rect x="72" y="116" width="78" height="8" fill="#0C2030" />
      <rect x="76" y="119" width="3" height="2" fill="#FF8AD8" />
      <rect x="81" y="119" width="3" height="2" fill="#FFD166" />
      <rect x="86" y="119" width="3" height="2" fill="#67E8A5" />
      <g className="screen-glow">
        <rect x="77" y="128" width="19" height="2" fill="#67E8A5" opacity="0.8" />
        <rect x="77" y="132" width="37" height="2" fill="#3B6F7A" />
        <rect x="83" y="136" width="25" height="2" fill="#5EE7FF" opacity="0.9" />
        <rect x="83" y="140" width="41" height="2" fill="#2D4D5B" />
        <rect x="89" y="144" width="15" height="2" fill="#C4A7FF" />
        <rect x="89" y="148" width="36" height="2" fill="#2D4D5B" />
        <rect x="77" y="152" width="28" height="2" fill="#FF8AD8" opacity="0.7" />
        <rect x="77" y="157" width="5" height="5" fill="#5EE7FF" />
        <rect x="108" y="160" width="2" height="1" fill="#FFD166" />
      </g>
      <rect x="72" y="168" width="78" height="2" fill="#0A1722" />
      <rect x="99" y="178" width="24" height="4" fill="#22203D" />
      <rect x="108" y="170" width="6" height="9" fill="#2B2848" />
      <rect x="88" y="106" width="46" height="2" fill="#2E294E" />
      <rect x="164" y="116" width="1" height="60" fill="#0D0B18" opacity="0.55" />
      <rect x="70" y="172" width="82" height="2" fill="#05050F" opacity="0.5" />

      {/* Monitor glow */}
      <rect x="44" y="118" width="128" height="72" fill="#5EE7FF" opacity="0.028" />
      <rect x="58" y="150" width="108" height="35" fill="#5EE7FF" opacity="0.028" />

      {/* Keyboard */}
      <rect x="84" y="169" width="56" height="10" fill="#17152A" />
      <rect x="87" y="171" width="50" height="5" fill="#2B2946" />
      <g fill="#4A4770">
        <rect x="90" y="172" width="3" height="2" />
        <rect x="95" y="172" width="3" height="2" />
        <rect x="100" y="172" width="3" height="2" />
        <rect x="105" y="172" width="3" height="2" />
        <rect x="110" y="172" width="3" height="2" />
        <rect x="115" y="172" width="3" height="2" />
        <rect x="120" y="172" width="3" height="2" />
        <rect x="125" y="172" width="3" height="2" />
      </g>
      <rect x="102" y="176" width="20" height="2" fill="#5EE7FF" opacity="0.3" />

      {/* Notebook */}
      <rect x="150" y="168" width="14" height="12" fill="#D7C8E8" />
      <rect x="152" y="170" width="10" height="1" fill="#9482AB" />
      <rect x="152" y="173" width="7" height="1" fill="#9482AB" />
      <rect x="150" y="168" width="2" height="12" fill="#8D5EC4" />

      {/* Mug */}
      <rect x="169" y="167" width="12" height="12" fill="#23374A" />
      <rect x="171" y="165" width="8" height="3" fill="#5EE7FF" />
      <rect x="181" y="170" width="4" height="5" fill="#23374A" />
      <rect x="183" y="171" width="2" height="2" fill="#0B0C18" />
      <rect x="172" y="176" width="5" height="1" fill="#67E8A5" opacity="0.4" />
      <g opacity="0.5">
        <rect x="173" y="159" width="2" height="4" fill="#B3ADCF" className="float-slow" />
        <rect x="177" y="156" width="2" height="5" fill="#B3ADCF" className="float-delayed" />
      </g>

      {/* Desk cat */}
      <g>
        <rect x="197" y="166" width="31" height="14" fill="#0B0914" />
        <rect x="202" y="159" width="17" height="17" fill="#141221" />
        <rect x="200" y="157" width="5" height="6" fill="#141221" />
        <rect x="215" y="156" width="5" height="7" fill="#141221" />
        <rect x="201" y="158" width="2" height="2" fill="#FF8AD8" />
        <rect x="216" y="157" width="2" height="2" fill="#FF8AD8" />
        <rect x="204" y="164" width="3" height="2" fill="#FFD166" />
        <rect x="213" y="164" width="3" height="2" fill="#FFD166" />
        <rect x="209" y="168" width="2" height="1" fill="#FF8AD8" />
        <rect x="197" y="174" width="12" height="5" fill="#0B0914" />
        <rect x="223" y="168" width="4" height="11" fill="#0B0914" />
        <rect x="225" y="175" width="7" height="3" fill="#0B0914" />
        <g className="sprite-tail">
          <rect x="228" y="176" width="12" height="3" fill="#0B0914" />
          <rect x="236" y="172" width="3" height="7" fill="#0B0914" />
          <rect x="237" y="172" width="2" height="2" fill="#141221" />
        </g>
      </g>

      {/* Power strip */}
      <rect x="161" y="184" width="22" height="3" fill="#0C0A15" />
      <rect x="164" y="185" width="2" height="1" fill="#5EE7FF" opacity="0.6" />
      <rect x="169" y="185" width="2" height="1" fill="#FFD166" opacity="0.6" />

      {/* Character */}
      <DeveloperCharacter />

      {/* Plant */}
      <rect x="331" y="214" width="25" height="21" fill="#2A183F" />
      <rect x="334" y="211" width="19" height="4" fill="#412557" />
      <rect x="336" y="218" width="15" height="11" fill="#3A2152" />
      <rect x="337" y="219" width="3" height="7" fill="#4F3067" />
      <rect x="330" y="207" width="5" height="8" fill="#2C8768" />
      <rect x="336" y="201" width="5" height="12" fill="#37A47D" />
      <rect x="342" y="198" width="5" height="15" fill="#42B88A" />
      <rect x="348" y="203" width="6" height="11" fill="#2E9872" />
      <rect x="353" y="211" width="3" height="7" fill="#277A5C" />
      <rect x="342" y="195" width="4" height="6" fill="#67E8A5" />
      <rect x="337" y="205" width="3" height="3" fill="#67E8A5" opacity="0.7" />
      <rect x="349" y="207" width="3" height="3" fill="#67E8A5" opacity="0.55" />

      {/* Foreground atmosphere */}
      <g fill="#5EE7FF" opacity="0.35">
        <rect x="57" y="137" width="1" height="1" />
        <rect x="170" y="120" width="2" height="2" />
        <rect x="329" y="168" width="1" height="1" />
        <rect x="188" y="90" width="1" height="1" />
      </g>
      <g fill="#C4A7FF" opacity="0.24">
        <rect x="237" y="146" width="2" height="2" />
        <rect x="34" y="108" width="1" height="1" />
        <rect x="218" y="63" width="1" height="1" />
      </g>

      {/* Dark bottom fade */}
      <rect x="0" y="248" width="360" height="12" fill="#05050F" opacity="0.55" />
    </svg>
  );
}
