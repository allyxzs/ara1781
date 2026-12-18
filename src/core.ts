// ARA 1781 Youth Sports Planner — core logic (pure, testable).

export interface Result { stats:{k:string,v:string}[]; bars:{k:string,pct:number,v:string}[]; items:{title:string,sub:string,tag:string}[]; notes:string[] }
const ACT:[string,string,number,number][]=[
 ["Cone tag chase","games",5,11],["Sharks and minnows","games",5,12],["Dribbling gates","skills",6,14],
 ["Passing pairs ladder","skills",8,16],["3v3 small-sided game","team",8,18],["Keep-ball rondo 4v1","team",10,18],
 ["Relay with ball skills","games",5,12],["Target shooting corners","skills",9,18],["Team treasure hunt run","team",6,13],
 ["Balance and hop course","skills",5,10],["Capture the flag (small field)","games",9,18],["Two-touch team challenge","team",12,18]];
export const DEMO={age:10,minutes:60,players:14,intensity:3,focus:"games"};
export function compute(inp:any):Result{
 const age=Number(inp?.age),minutes=Number(inp?.minutes),players=Number(inp?.players),intensity=Number(inp?.intensity),focus=String(inp?.focus??"games");
 if(!Number.isFinite(age)||age<5||age>18) throw new Error("age must be 5-18");
 if(!Number.isFinite(minutes)||minutes<20||minutes>120) throw new Error("minutes must be 20-120");
 if(!Number.isFinite(players)||players<2||players>40) throw new Error("players must be 2-40");
 if(![1,2,3,4,5].includes(intensity)) throw new Error("intensity must be 1-5");
 if(!["games","skills","team"].includes(focus)) throw new Error("focus must be games|skills|team");
 const band=age<=7?["5-7 mini",45]:age<=11?["8-11 junior",60]:age<=14?["12-14 youth",75]:["15-18 teen",90];
 const warm=Math.round(minutes*.15),skill=Math.round(minutes*.30),cool=Math.round(minutes*.15),game=minutes-warm-skill-cool;
 const breaks=Math.max(1,Math.floor(minutes/20)),groups=Math.ceil(players/12);
 const notes:string[]=[];
 if(minutes>Number(band[1]))notes.push("toolong");
 if(intensity>=4&&age<12)notes.push("intense");
 if(players>24)notes.push("biggroup");
 if(!notes.length)notes.push("balanced");
 notes.push("hydrate");
 const items=ACT.filter(a=>age>=a[2]&&age<=a[3])
   .sort((a,b)=>(b[1]===focus?1:0)-(a[1]===focus?1:0)).slice(0,6)
   .map(a=>({title:a[0],sub:`ages ${a[2]}-${a[3]}`,tag:a[1]}));
 const bar=(k:string,m:number)=>({k,pct:Math.round(m/minutes*100),v:`${m} min`});
 return {stats:[{k:"group",v:String(band[0])},{k:"total",v:`${minutes}`},{k:"breaks",v:`${breaks}`},{k:"groups",v:`${groups}`}],
  bars:[bar("warm",warm),bar("skill",skill),bar("game",game),bar("cool",cool)],items,notes};
}

export const LABELS: Record<string,string> = {"group": "Age band", "total": "Planned minutes", "breaks": "Water breaks", "groups": "Coaching groups", "warm": "Warm-up play", "skill": "Skill block", "game": "Game block", "cool": "Cool-down", "balanced": "Balanced session: duration and intensity fit the age band.", "toolong": "Longer than recommended for this age — shorten or add a long free-play break.", "intense": "High intensity for under-12s — keep it playful and watch for fatigue.", "biggroup": "Big group: split into smaller groups so everyone touches the ball often.", "hydrate": "Water available at every break; stop if a child feels unwell."};
export const SLOGANS: Record<string,string> = {en:"Fun first: age-appropriate sessions where play leads and pressure stays out.",pt:"Diversão primeiro: sessões adequadas à idade, com brincadeira na frente e sem pressão.",es:"Diversión primero: sesiones adecuadas a la edad, con juego al frente y sin presión."};
export function graficoSvg(): string {
  const r = compute(DEMO); const W = 880, rowH = 44, H = 96 + r.bars.length * rowH;
  const esc = (x:string) => x.replace(/&/g,"&amp;").replace(/</g,"&lt;");
  let out = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" font-family="sans-serif">`;
  out += `<rect width="${W}" height="${H}" fill="#06121d"/>`;
  out += `<text x="36" y="46" font-size="26" font-weight="800" fill="#f0f9ff">ARA 1781 — ${esc("Youth Sports Planner")}</text>`;
  r.bars.forEach((b,i) => {
    const y = 76 + i * rowH, w = Math.max(4, Math.min(100,b.pct)) / 100 * 480;
    const lab = b.v.includes("·") ? b.v : (LABELS[b.k] || b.k) + " · " + b.v;
    out += `<text x="36" y="${y+20}" font-size="16" fill="#9cc8dd">${esc(lab)}</text>`;
    out += `<rect x="36" y="${y+26}" width="480" height="12" rx="6" fill="#ffffff22"/>`;
    out += `<rect x="36" y="${y+26}" width="${w.toFixed(1)}" height="12" rx="6" fill="#38bdf8"/>`;
    out += `<text x="532" y="${y+38}" font-size="16" font-weight="700" fill="#38bdf8">${b.pct}%</text>`;
  });
  return out + "</svg>\n";
}
