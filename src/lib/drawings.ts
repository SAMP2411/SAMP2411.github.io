const wheel = (x:number,y:number,r=26) => `<g transform="translate(${x} ${y})"><circle r="${r}" fill="#392f27"/><circle r="${r*.68}" fill="#fdf6e8"/><g class="spokes"><path d="M-12 0H12M0-12V12"/><circle r="6" fill="#db592b"/></g></g>`;
const face = `<g class="sensor"><rect x="111" y="52" width="104" height="62" rx="23" fill="#fffaf0"/><rect x="124" y="64" width="79" height="36" rx="16" fill="#342e26"/><g stroke="#fff9e8" stroke-width="7"><path d="M147 78v8m32-8v8"/></g><path d="M215 79h7v13h-7M129 52l-8-19"/><circle cx="120" cy="31" r="6" fill="#d95627"/></g>`;
const base = `<rect x="76" y="130" width="174" height="53" rx="18" fill="#dc622f"/><path d="M91 141h32m-32 7h20m109-7h14"/>${wheel(112,178)}${wheel(214,178)}`;
const rover = `<path d="M151 130v-24h24v24" fill="#edbc89"/>${face}${base}`;
const lidar = `<path class="beam" d="M160 99L48 60Q32 95 43 118Z" fill="#e56732" stroke="none" opacity=".22"/><rect x="137" y="90" width="46" height="40" rx="7"/><path d="M137 102h46v10h-46z" fill="#dc622f"/>`;
const arm = `<path d="M80 194h85l-9-24H90Z"/><g class="joint"><path d="M107 170L74 87 164 44 227 91l-13 18-56-37-54 27 32 71Z" fill="#e77942"/><circle cx="89" cy="94" r="18"/><circle cx="160" cy="58" r="17"/><path d="M213 106l-19 20 9 14m23-46 17 20-6 19"/></g>`;
const monitor = `<rect x="63" y="40" width="194" height="136" rx="12"/><path d="M147 176v20h-27 80-27v-20"/>`;
const signal = `<path class="trace" stroke="#c64918" d="M80 119h27l12-30 20 52 15-89 16 70 14-21 8 18h48"/>`;
const map = `<path d="M45 145V42h85v30h58V42h84v108h-37M63 104h33V80m112 13h33"/><path class="trace" stroke="#cc501f" stroke-dasharray="6 6" d="M59 60h52v33h88v33h56"/>`;
const board = `<rect x="48" y="44" width="224" height="141" rx="10" fill="#ecd7b5"/><rect x="113" y="79" width="86" height="70" rx="6" fill="#fff9ec"/><path d="M113 96H82V60M113 124H66m109-45V55m-50 94v22h-53m127-49h37v45m-37-69h52"/><circle cx="82" cy="60" r="6" fill="#d85925"/><path class="trace" d="M139 100l-12 14 12 13m33-27 12 14-12 13m-10-33-12 40" stroke="#be481b"/>`;
const drawings:Record<string,string> = {
 hero: rover,
 lost: rover+'<path d="M247 49q0-20 17-17t-3 24v9m0 12v2" stroke="#ce4c17" stroke-width="5"/>',
 "turtlebot3-navigation": map+'<g transform="translate(48 55) scale(.7)">'+lidar+base+'</g>',
 "distributed-state-estimation":board,
 "ur10-manipulator":arm+'<path d="M209 185v-27h30v27m-45 0h61"/>',
 "telepresence-robot":'<rect x="154" y="75" width="15" height="102"/><rect x="112" y="22" width="99" height="83" rx="12" fill="#e47338"/><circle cx="161" cy="51" r="13"/><path d="M136 88q26-38 51 0Z"/><g transform="translate(46 51) scale(.7)">'+base+'</g>',
 "so101-robot-learning":arm+'<circle cx="218" cy="146" r="14" fill="#d55525"/><path d="M185 165h68v24h-68Z"/>',
 "rst-hackathon":arm+'<circle cx="218" cy="138" r="11" fill="#db592b"/><path class="trace" d="M228 132Q269 65 298 168" stroke-dasharray="5 6"/><path d="M273 171h37l-6 22h-25Z"/>',
 "autonomous-industrial-inspection-robot":'<path d="M42 166V61l55-28v28l55-28v28h58V26h24v35h39v105Z"/><g transform="translate(33 43) scale(.79)">'+lidar+base+'</g>',
 "robot-fleet-observability-platform":monitor+signal+[0,1,2].map(i=>`<g transform="translate(${47+i*77} 116) scale(.31)">${base}</g>`).join(""),
 "industrial-robot-operations-intelligence":monitor+'<path d="M91 78l6 7 12-15m15 9h94M91 107l6 7 12-15m15 9h65M91 136l6 7 12-15m15 9h81"/><circle cx="216" cy="130" r="26" fill="#f3b88a"/><path d="M236 149l35 35"/>',
 "offline-face-recognition":monitor+'<path d="M105 88V63h26m58 0h26v25m0 44v21h-26m-58 0h-26v-21"/><ellipse cx="160" cy="108" rx="35" ry="44"/><path d="M146 99v4m28-4v4m-26 19q12 11 24 0"/><path class="trace" stroke="#d5521b" d="M110 109h100"/>',
 "iiot-anomaly-detector":monitor+signal+'<circle cx="154" cy="54" r="15" fill="none" stroke="#d6501b"/>',
 "unmanned-ground-vehicle":lidar+base+wheel(163,178,24)+'<path d="M211 130V48m-10 0h20m-27-10q17-13 34 0"/>',
 "competitive-robotics":base+'<path d="M101 130V52h17v78m0-60h114l28-28m-28 28 28 28M129 130l56-60"/><circle cx="263" cy="70" r="16" fill="#e8793f"/>',
};
export function drawing(id:string) {
 return `<svg class="sketch" aria-hidden="true" viewBox="0 0 320 226" fill="#fff9ed" stroke="#392e25" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="161" cy="203" rx="119" ry="7" stroke="none" fill="#ddc8a9"/><circle cx="172" cy="107" r="94" fill="#f5dfbd" stroke="none"/>${drawings[id]}</svg>`;
}
