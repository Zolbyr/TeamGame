"use client";

import { useState, useEffect, useRef, useCallback } from "react";

// ═══════════════════════════════════════
// GAME CONSTANTS
// ═══════════════════════════════════════
const GW = 400, GH = 600, PIPE_W = 52, GAP = 155;
const B_GRAV = 0.28, B_JUMP = -5.8, B_SPEED = 1.6, B_INT = 2200, SPD_STEP = 30;

// ═══════════════════════════════════════
// CHARACTER DATA
// ═══════════════════════════════════════
const SKIN = ["#FFDCB5","#F5C5A3","#D4A574","#C08B5C","#8D5524","#5C3A1E"];
const HAIR_C = ["#1a1a2e","#4A3120","#8B4513","#D2691E","#FFD700","#FF4500","#C026D3","#3B82F6","#FF69B4","#F1F5F9"];
const OUTFIT_C = ["#EF4444","#3B82F6","#10B981","#F59E0B","#8B5CF6","#EC4899","#06B6D4","#F97316"];
const HAT_C = ["none","#EF4444","#3B82F6","#10B981","#F59E0B","#8B5CF6","#1a1a2e","#F1F5F9","#EC4899","#F97316"];

const FACE_SHAPES = ["Дугуй","Дөрвөлж","Өндөр","Өргөн"];
const EYE_STYLES = ["Энгийн","Том","Cool 😎","Аз жаргал","Ууртай"];
const MOUTH_STYLES = ["Инээмсэглэл","Жижиг","Нээлттэй","Тайван"];
const HAIR_STYLES = ["Богино","Урт","Mohawk","Буржгар","Толгой"];
const HAT_STYLES = ["Байхгүй","Малгай","Титэм","Дуулга"];

interface AvatarProps {
  skin: string; hairColor: string; outfitColor: string; hatColor: string;
  face: number; eyes: number; mouth: number; hair: number; hat: number;
}

function drawCharacter(ctx: CanvasRenderingContext2D, x: number, y: number, scale: number, av: AvatarProps, rotation = 0) {
  const s = scale;
  ctx.save();
  ctx.translate(x + 5*s, y + 6*s);
  ctx.rotate(rotation);
  ctx.translate(-5*s, -6*s);
  ctx.fillStyle = av.outfitColor;
  ctx.fillRect(2*s,10*s,6*s,4*s);ctx.fillRect(1*s,10*s,1*s,3*s);ctx.fillRect(8*s,10*s,1*s,3*s);
  ctx.fillStyle = shade(av.outfitColor,-20);ctx.fillRect(4*s,10*s,2*s,1*s);ctx.fillRect(3*s,11*s,1*s,3*s);
  ctx.fillStyle = av.skin;
  if(av.face===0){ctx.beginPath();ctx.arc(5*s,5.5*s,4.5*s,0,Math.PI*2);ctx.fill();}
  else if(av.face===1){rr(ctx,.8*s,1.2*s,8.4*s,8.4*s,1.2*s);}
  else if(av.face===2){ctx.beginPath();ctx.ellipse(5*s,5.5*s,3.8*s,5*s,0,0,Math.PI*2);ctx.fill();}
  else{ctx.beginPath();ctx.ellipse(5*s,5.5*s,5*s,4*s,0,0,Math.PI*2);ctx.fill();}
  ctx.fillStyle=shade(av.skin,-10);ctx.beginPath();ctx.arc(.5*s,5.5*s,.8*s,0,Math.PI*2);ctx.fill();ctx.beginPath();ctx.arc(9.5*s,5.5*s,.8*s,0,Math.PI*2);ctx.fill();
  drawEyes(ctx,s,av.eyes);drawMouth(ctx,s,av.mouth);
  if(av.hair!==4)drawHair(ctx,s,av.hair,av.hairColor);
  if(av.hat!==0)drawHat(ctx,s,av.hat,av.hatColor==="none"?"#EF4444":av.hatColor);
  ctx.restore();
}
function drawEyes(ctx:CanvasRenderingContext2D,s:number,st:number){if(st===0){ctx.fillStyle="#1a1a2e";ctx.beginPath();ctx.arc(3.3*s,5*s,.6*s,0,Math.PI*2);ctx.fill();ctx.beginPath();ctx.arc(6.7*s,5*s,.6*s,0,Math.PI*2);ctx.fill();ctx.fillStyle="#fff";ctx.beginPath();ctx.arc(3.6*s,4.7*s,.2*s,0,Math.PI*2);ctx.fill();ctx.beginPath();ctx.arc(7*s,4.7*s,.2*s,0,Math.PI*2);ctx.fill();}else if(st===1){ctx.fillStyle="#fff";ctx.beginPath();ctx.arc(3.3*s,5*s,1.1*s,0,Math.PI*2);ctx.fill();ctx.beginPath();ctx.arc(6.7*s,5*s,1.1*s,0,Math.PI*2);ctx.fill();ctx.fillStyle="#1a1a2e";ctx.beginPath();ctx.arc(3.5*s,5.1*s,.6*s,0,Math.PI*2);ctx.fill();ctx.beginPath();ctx.arc(6.9*s,5.1*s,.6*s,0,Math.PI*2);ctx.fill();}else if(st===2){ctx.fillStyle="#1a1a2e";ctx.fillRect(1.8*s,4.3*s,6.4*s,1.6*s);ctx.fillStyle="rgba(100,200,255,0.4)";ctx.fillRect(2.2*s,4.5*s,2.4*s,1.1*s);ctx.fillRect(5.4*s,4.5*s,2.4*s,1.1*s);}else if(st===3){ctx.strokeStyle="#1a1a2e";ctx.lineWidth=s*.5;ctx.beginPath();ctx.arc(3.3*s,5.2*s,.8*s,Math.PI,0);ctx.stroke();ctx.beginPath();ctx.arc(6.7*s,5.2*s,.8*s,Math.PI,0);ctx.stroke();}else{ctx.fillStyle="#1a1a2e";ctx.beginPath();ctx.arc(3.3*s,5.2*s,.6*s,0,Math.PI*2);ctx.fill();ctx.beginPath();ctx.arc(6.7*s,5.2*s,.6*s,0,Math.PI*2);ctx.fill();ctx.strokeStyle="#1a1a2e";ctx.lineWidth=s*.5;ctx.beginPath();ctx.moveTo(2*s,3.8*s);ctx.lineTo(4.2*s,4.2*s);ctx.stroke();ctx.beginPath();ctx.moveTo(8*s,3.8*s);ctx.lineTo(5.8*s,4.2*s);ctx.stroke();}}
function drawMouth(ctx:CanvasRenderingContext2D,s:number,st:number){if(st===0){ctx.strokeStyle="#1a1a2e";ctx.lineWidth=s*.4;ctx.beginPath();ctx.arc(5*s,7*s,1.2*s,.1,Math.PI-.1);ctx.stroke();}else if(st===1){ctx.fillStyle="#1a1a2e";ctx.beginPath();ctx.arc(5*s,7.3*s,.4*s,0,Math.PI*2);ctx.fill();}else if(st===2){ctx.fillStyle="#1a1a2e";ctx.beginPath();ctx.ellipse(5*s,7.3*s,1*s,.7*s,0,0,Math.PI*2);ctx.fill();ctx.fillStyle="#c0392b";ctx.beginPath();ctx.ellipse(5*s,7.5*s,.6*s,.35*s,0,0,Math.PI*2);ctx.fill();}else{ctx.strokeStyle="#1a1a2e";ctx.lineWidth=s*.4;ctx.beginPath();ctx.moveTo(3.8*s,7.3*s);ctx.lineTo(6.2*s,7.3*s);ctx.stroke();}}
function drawHair(ctx:CanvasRenderingContext2D,s:number,st:number,c:string){ctx.fillStyle=c;if(st===0){ctx.beginPath();ctx.moveTo(1*s,4*s);ctx.quadraticCurveTo(1*s,.5*s,5*s,.5*s);ctx.quadraticCurveTo(9*s,.5*s,9*s,4*s);ctx.lineTo(8.5*s,3.5*s);ctx.quadraticCurveTo(5*s,1.8*s,1.5*s,3.5*s);ctx.closePath();ctx.fill();}else if(st===1){ctx.beginPath();ctx.moveTo(.5*s,5*s);ctx.quadraticCurveTo(.2*s,.5*s,5*s,.2*s);ctx.quadraticCurveTo(9.8*s,.5*s,9.5*s,5*s);ctx.lineTo(9.5*s,10*s);ctx.lineTo(8.5*s,9*s);ctx.lineTo(8.5*s,3.5*s);ctx.quadraticCurveTo(5*s,1.8*s,1.5*s,3.5*s);ctx.lineTo(1.5*s,9*s);ctx.lineTo(.5*s,10*s);ctx.closePath();ctx.fill();}else if(st===2){ctx.beginPath();ctx.moveTo(3.5*s,3*s);ctx.quadraticCurveTo(4*s,-2*s,5*s,-2.5*s);ctx.quadraticCurveTo(6*s,-2*s,6.5*s,3*s);ctx.closePath();ctx.fill();ctx.fillRect(3*s,1.5*s,4*s,2*s);}else if(st===3){[1.5,2.5,4,5.5,7,8.5].forEach((px,i)=>{const cy=[2.5,1.2,.5,.5,1.2,2.5][i];ctx.beginPath();ctx.arc(px*s,cy*s,1.3*s,0,Math.PI*2);ctx.fill();});}}
function drawHat(ctx:CanvasRenderingContext2D,s:number,st:number,c:string){if(st===1){ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(0,2.5*s);ctx.quadraticCurveTo(.5*s,0,5*s,-.5*s);ctx.quadraticCurveTo(9.5*s,0,10*s,2.5*s);ctx.closePath();ctx.fill();ctx.fillStyle=shade(c,-25);ctx.fillRect(-.5*s,2*s,11*s,1.2*s);}else if(st===2){ctx.fillStyle="#FFD700";ctx.beginPath();ctx.moveTo(1*s,2.5*s);ctx.lineTo(1.5*s,-.5*s);ctx.lineTo(3*s,1.5*s);ctx.lineTo(5*s,-1.5*s);ctx.lineTo(7*s,1.5*s);ctx.lineTo(8.5*s,-.5*s);ctx.lineTo(9*s,2.5*s);ctx.closePath();ctx.fill();ctx.fillStyle="#F59E0B";ctx.fillRect(1*s,1.5*s,8*s,1.2*s);}else if(st===3){ctx.fillStyle=c;ctx.beginPath();ctx.arc(5*s,3*s,5.2*s,Math.PI,0);ctx.closePath();ctx.fill();ctx.fillStyle=shade(c,-15);ctx.fillRect(-.2*s,2.5*s,10.4*s,1*s);ctx.fillStyle="rgba(100,200,255,0.35)";ctx.fillRect(1.5*s,3.5*s,7*s,2*s);}}
function shade(color:string,pct:number){try{const n=parseInt(color.replace("#",""),16);const r=Math.min(255,Math.max(0,(n>>16)+pct));const g=Math.min(255,Math.max(0,((n>>8)&0xFF)+pct));const b=Math.min(255,Math.max(0,(n&0xFF)+pct));return`#${(0x1000000+r*0x10000+g*0x100+b).toString(16).slice(1)}`;}catch{return color;}}
function rr(ctx:CanvasRenderingContext2D,x:number,y:number,w:number,h:number,r:number){ctx.beginPath();ctx.moveTo(x+r,y);ctx.lineTo(x+w-r,y);ctx.quadraticCurveTo(x+w,y,x+w,y+r);ctx.lineTo(x+w,y+h-r);ctx.quadraticCurveTo(x+w,y+h,x+w-r,y+h);ctx.lineTo(x+r,y+h);ctx.quadraticCurveTo(x,y+h,x,y+h-r);ctx.lineTo(x,y+r);ctx.quadraticCurveTo(x,y,x+r,y);ctx.fill();}
function drawPipe(ctx:CanvasRenderingContext2D,x:number,topH:number,botY:number){const c=16;for(let p=0;p<topH-c;p+=4){ctx.fillStyle=p%8===0?"#2d8a4e":"#34a853";ctx.fillRect(x+4,p,PIPE_W-8,4);ctx.fillStyle="#1e6b3a";ctx.fillRect(x,p,4,4);ctx.fillRect(x+PIPE_W-4,p,4,4);}ctx.fillStyle="#2d8a4e";ctx.fillRect(x-4,topH-c,PIPE_W+8,c);ctx.fillStyle="#1e6b3a";ctx.fillRect(x-4,topH-c,4,c);ctx.fillRect(x+PIPE_W,topH-c,4,c);ctx.fillStyle="#5cdb7f";ctx.fillRect(x+4,topH-c+2,PIPE_W-12,4);ctx.fillStyle="#2d8a4e";ctx.fillRect(x-4,botY,PIPE_W+8,c);ctx.fillStyle="#1e6b3a";ctx.fillRect(x-4,botY,4,c);ctx.fillRect(x+PIPE_W,botY,4,c);ctx.fillStyle="#5cdb7f";ctx.fillRect(x+4,botY+2,PIPE_W-12,4);for(let p=botY+c;p<GH;p+=4){ctx.fillStyle=p%8===0?"#2d8a4e":"#34a853";ctx.fillRect(x+4,p,PIPE_W-8,4);ctx.fillStyle="#1e6b3a";ctx.fillRect(x,p,4,4);ctx.fillRect(x+PIPE_W-4,p,4,4);}}
function drawGround(ctx:CanvasRenderingContext2D,off:number){ctx.fillStyle="#8B6914";ctx.fillRect(0,GH-40,GW,40);ctx.fillStyle="#5cdb7f";ctx.fillRect(0,GH-40,GW,8);ctx.fillStyle="#34a853";for(let i=-1;i<GW/12+2;i++)ctx.fillRect((i*12+(off%12)),GH-44,8,4);}
function drawClouds(ctx:CanvasRenderingContext2D,off:number){ctx.fillStyle="rgba(255,255,255,0.12)";[[50,60,60],[200,100,80],[340,40,50],[150,150,40]].forEach(([cx,cy,cw])=>{const x=((cx-off*0.2)%(GW+100)+GW+100)%(GW+100)-50;ctx.beginPath();ctx.arc(x,cy,cw/3,0,Math.PI*2);ctx.arc(x+cw/4,cy-cw/6,cw/3.5,0,Math.PI*2);ctx.arc(x+cw/2,cy,cw/4,0,Math.PI*2);ctx.fill();});}
function drawStars(ctx:CanvasRenderingContext2D){[[30,20],[80,50],[150,30],[220,70],[280,25],[350,55],[60,90],[190,85],[320,45],[100,110],[250,100],[370,80]].forEach(([sx,sy])=>{ctx.fillStyle=`rgba(255,255,255,${0.2+Math.sin(Date.now()/800+sx)*0.15})`;ctx.fillRect(sx,sy,2,2);});}

function getAvatarProps(av: any): AvatarProps {
  return { skin:SKIN[av.skin], hairColor:HAIR_C[av.hairColor], outfitColor:OUTFIT_C[av.outfitColor], hatColor:HAT_C[av.hatColor], face:av.face, eyes:av.eyes, mouth:av.mouth, hair:av.hair, hat:av.hat };
}

// ═══════════════════════════════════════
// COMPONENT
// ═══════════════════════════════════════
interface Props { onExit: () => void; }

export default function FlappyPixel({ onExit }: Props) {
  const [screen, setScreen] = useState<"creator"|"game">("creator");
  const [avatar, setAvatar] = useState({ skin:0,hairColor:0,outfitColor:0,hatColor:0,face:0,eyes:0,mouth:0,hair:0,hat:0 });
  const avProps = getAvatarProps(avatar);

  if (screen === "creator") return <Creator avatar={avatar} setAvatar={setAvatar} avProps={avProps} onDone={()=>setScreen("game")} onExit={onExit}/>;
  return <FlappyGame avatar={avProps} onBack={()=>setScreen("creator")} onExit={onExit}/>;
}

// ═══════════════════════════════════════
// CREATOR
// ═══════════════════════════════════════
function Creator({avatar,setAvatar,avProps,onDone,onExit}:{avatar:any;setAvatar:any;avProps:AvatarProps;onDone:()=>void;onExit:()=>void}) {
  const cvRef=useRef<HTMLCanvasElement>(null);
  const[tab,setTab]=useState("face");
  useEffect(()=>{let f:number;const draw=()=>{const c=cvRef.current;if(!c)return;const ctx=c.getContext("2d")!;ctx.clearRect(0,0,200,200);const g=ctx.createRadialGradient(100,105,10,100,105,90);g.addColorStop(0,"rgba(255,215,0,0.08)");g.addColorStop(1,"transparent");ctx.fillStyle=g;ctx.fillRect(0,0,200,200);ctx.fillStyle="rgba(0,0,0,0.15)";ctx.beginPath();ctx.ellipse(100,175,40,8,0,0,Math.PI*2);ctx.fill();drawCharacter(ctx,50,45+Math.sin(Date.now()/500)*4,10,avProps);f=requestAnimationFrame(draw);};f=requestAnimationFrame(draw);return()=>cancelAnimationFrame(f);},[avatar]);
  const u=(k:string,v:number)=>setAvatar((p:any)=>({...p,[k]:v}));
  const tabs=[{id:"face",icon:"😊",label:"Нүүр"},{id:"hair",icon:"💇",label:"Үс"},{id:"outfit",icon:"👕",label:"Хувцас"},{id:"hat",icon:"🎩",label:"Малгай"}];
  return(
    <div style={cs.wrap}><div style={cs.inner}>
      <button onClick={onExit} style={cs.backLink}>← ЦЭСРҮҮ</button>
      <div style={{textAlign:"center",marginBottom:8}}><h1 style={cs.title}>ДҮРЭЭ БҮТЭЭ</h1><p style={{color:"#666",fontSize:13,margin:0}}>Pixel art аватараа тохируул</p></div>
      <div style={{display:"flex",justifyContent:"center",margin:"12px 0"}}><canvas ref={cvRef} width={200} height={200} style={cs.preview}/></div>
      <div style={cs.tabRow}>{tabs.map(t=>(<button key={t.id} onClick={()=>setTab(t.id)} style={{...cs.tab,...(tab===t.id?cs.tabOn:{})}}><span style={{fontSize:18}}>{t.icon}</span><span style={{fontSize:11}}>{t.label}</span></button>))}</div>
      <div style={cs.ctrl}>
        {tab==="face"&&<><Opt label="Арьс" opts={SKIN} val={avatar.skin} set={v=>u("skin",v)} type="color"/><Opt label="Хэлбэр" opts={FACE_SHAPES} val={avatar.face} set={v=>u("face",v)}/><Opt label="Нүд" opts={EYE_STYLES} val={avatar.eyes} set={v=>u("eyes",v)}/><Opt label="Ам" opts={MOUTH_STYLES} val={avatar.mouth} set={v=>u("mouth",v)}/></>}
        {tab==="hair"&&<><Opt label="Загвар" opts={HAIR_STYLES} val={avatar.hair} set={v=>u("hair",v)}/>{avatar.hair!==4&&<Opt label="Өнгө" opts={HAIR_C} val={avatar.hairColor} set={v=>u("hairColor",v)} type="color"/>}</>}
        {tab==="outfit"&&<Opt label="Хувцас" opts={OUTFIT_C} val={avatar.outfitColor} set={v=>u("outfitColor",v)} type="color"/>}
        {tab==="hat"&&<><Opt label="Төрөл" opts={HAT_STYLES} val={avatar.hat} set={v=>u("hat",v)}/>{avatar.hat!==0&&avatar.hat!==2&&<Opt label="Өнгө" opts={HAT_C.filter(c=>c!=="none")} val={Math.max(0,avatar.hatColor-1)} set={v=>u("hatColor",v+1)} type="color"/>}</>}
      </div>
      <button style={cs.playBtn} onClick={onDone}>ТОГЛОХ 🎮</button>
    </div></div>
  );
}
function Opt({label,opts,val,set,type}:{label:string;opts:string[];val:number;set:(v:number)=>void;type?:string}){return(<div style={{marginBottom:14}}><span style={{display:"block",fontSize:12,color:"#777",marginBottom:8,letterSpacing:1}}>{label}</span><div style={{display:"flex",gap:8,flexWrap:"wrap"}}>{opts.map((o,i)=>(<button key={i} onClick={()=>set(i)} style={{padding:type==="color"?0:"6px 13px",borderRadius:type==="color"?"50%":8,width:type==="color"?30:"auto",height:type==="color"?30:"auto",border:val===i?(type==="color"?"3px solid #FFD700":"1px solid #FFD700"):"1px solid rgba(255,255,255,0.08)",background:type==="color"?o:(val===i?"rgba(255,215,0,0.15)":"rgba(255,255,255,0.04)"),color:val===i?"#FFD700":"#bbb",cursor:"pointer",fontSize:12,fontWeight:600,boxShadow:val===i&&type==="color"?`0 0 10px ${o}`:"none"}}>{type!=="color"?o:""}</button>))}</div></div>);}

// ═══════════════════════════════════════
// FLAPPY GAME
// ═══════════════════════════════════════
function FlappyGame({avatar,onBack,onExit}:{avatar:AvatarProps;onBack:()=>void;onExit:()=>void}){
  const cvRef=useRef<HTMLCanvasElement>(null);
  const[gs,setGs]=useState<"menu"|"playing"|"dead">("menu");
  const[score,setScore]=useState(0);
  const[best,setBest]=useState(0);
  const sRef=useRef<"menu"|"playing"|"dead">("menu");
  const lpRef=useRef<number|null>(null);
  const gRef=useRef({birdY:GH/2,vel:0,pipes:[] as any[],score:0,gOff:0,lastP:0,frame:0});
  const reset=()=>{const g=gRef.current;g.birdY=GH/2-20;g.vel=0;g.pipes=[];g.score=0;g.lastP=Date.now();g.frame=0;};
  const jump=useCallback(()=>{if(sRef.current==="menu"){reset();sRef.current="playing";setGs("playing");gRef.current.vel=B_JUMP;startLoop();}else if(sRef.current==="playing"){gRef.current.vel=B_JUMP;}else if(sRef.current==="dead"){reset();sRef.current="playing";setGs("playing");setScore(0);gRef.current.vel=B_JUMP;startLoop();}},[]);
  useEffect(()=>{const h=(e:KeyboardEvent)=>{if(e.code==="Space"||e.code==="ArrowUp"){e.preventDefault();jump();}};window.addEventListener("keydown",h);drawMenu();return()=>{window.removeEventListener("keydown",h);if(lpRef.current)cancelAnimationFrame(lpRef.current);};},[jump]);
  const drawMenu=()=>{const c=cvRef.current;if(!c)return;const ctx=c.getContext("2d")!;const gr=ctx.createLinearGradient(0,0,0,GH);gr.addColorStop(0,"#0f0c29");gr.addColorStop(.5,"#302b63");gr.addColorStop(1,"#24243e");ctx.fillStyle=gr;ctx.fillRect(0,0,GW,GH);drawStars(ctx);drawClouds(ctx,0);drawGround(ctx,0);drawCharacter(ctx,GW/2-16,GH/2-65+Math.sin(Date.now()/400)*12,3.2,avatar,Math.sin(Date.now()/400)*.12);ctx.fillStyle="#FFD700";ctx.font="bold 32px 'Courier New',monospace";ctx.textAlign="center";ctx.shadowColor="#000";ctx.shadowBlur=8;ctx.fillText("FLAPPY",GW/2,105);ctx.fillStyle="#fff";ctx.fillText("PIXEL",GW/2,145);ctx.shadowBlur=0;ctx.fillStyle=`rgba(255,255,255,${.5+Math.sin(Date.now()/400)*.3})`;ctx.font="13px 'Courier New',monospace";ctx.fillText("SPACE / TAP",GW/2,GH-80);if(best>0){ctx.fillStyle="#FFD700";ctx.font="12px 'Courier New',monospace";ctx.fillText(`🏆 ${best}`,GW/2,GH-60);}if(sRef.current==="menu")requestAnimationFrame(drawMenu);};
  const startLoop=()=>{const c=cvRef.current;if(!c)return;const ctx=c.getContext("2d")!;const loop=()=>{if(sRef.current!=="playing")return;const g=gRef.current;g.frame++;const lvl=Math.floor(g.score/SPD_STEP);const sm=1+lvl*.15;g.vel+=B_GRAV*sm;g.birdY+=g.vel;g.gOff+=B_SPEED*sm;if(Date.now()-g.lastP>Math.max(1200,B_INT/sm)){g.pipes.push({x:GW+10,topH:80+Math.random()*(GH-80-GAP-80),passed:false});g.lastP=Date.now();}g.pipes=g.pipes.filter((p:any)=>p.x>-PIPE_W-20);g.pipes.forEach((p:any)=>{p.x-=B_SPEED*sm;});g.pipes.forEach((p:any)=>{if(!p.passed&&p.x+PIPE_W<GW/2-16){p.passed=true;g.score++;setScore(g.score);}});const bL=GW/2-12,bR=bL+24,bT=g.birdY+6,bB=g.birdY+32;if(bB>=GH-40||bT<=0){die();return;}for(const p of g.pipes){if(bR>p.x-4&&bL<p.x+PIPE_W+4&&(bT<p.topH||bB>p.topH+GAP)){die();return;}}const gr2=ctx.createLinearGradient(0,0,0,GH);if(g.score>=10){gr2.addColorStop(0,"#0f0c29");gr2.addColorStop(.5,"#1a1a3e");gr2.addColorStop(1,"#16213e");}else{gr2.addColorStop(0,"#87CEEB");gr2.addColorStop(.6,"#98D8E8");gr2.addColorStop(1,"#78B8D0");}ctx.fillStyle=gr2;ctx.fillRect(0,0,GW,GH);if(g.score>=10)drawStars(ctx);drawClouds(ctx,g.gOff);g.pipes.forEach((p:any)=>drawPipe(ctx,p.x,p.topH,p.topH+GAP));drawGround(ctx,g.gOff);const rot=Math.max(-.35,Math.min(g.vel*.055,1));drawCharacter(ctx,GW/2-16,g.birdY,3.2,avatar,rot);ctx.fillStyle="#fff";ctx.font="bold 28px 'Courier New',monospace";ctx.textAlign="center";ctx.shadowColor="rgba(0,0,0,0.5)";ctx.shadowBlur=6;ctx.fillText(String(g.score),GW/2,45);ctx.shadowBlur=0;if(lvl>0){ctx.fillStyle="#FF6B6B";ctx.font="bold 11px 'Courier New',monospace";ctx.fillText(`🔥 x${sm.toFixed(1)}`,GW/2,65);}lpRef.current=requestAnimationFrame(loop);};lpRef.current=requestAnimationFrame(loop);};
  const die=()=>{sRef.current="dead";setGs("dead");if(gRef.current.score>best)setBest(gRef.current.score);if(lpRef.current)cancelAnimationFrame(lpRef.current);drawDead();};
  const drawDead=()=>{const c=cvRef.current;if(!c)return;const ctx=c.getContext("2d")!;const g=gRef.current;ctx.fillStyle="rgba(0,0,0,0.55)";ctx.fillRect(0,0,GW,GH);ctx.fillStyle="rgba(20,20,40,0.92)";const pw=260,ph=220,px=(GW-pw)/2,py=(GH-ph)/2-20;ctx.beginPath();ctx.roundRect(px,py,pw,ph,12);ctx.fill();ctx.strokeStyle="#FFD700";ctx.lineWidth=2;ctx.stroke();drawCharacter(ctx,GW/2-16,py+15,3.2,avatar);ctx.fillStyle="#e74c3c";ctx.font="bold 18px 'Courier New',monospace";ctx.textAlign="center";ctx.fillText("GAME OVER",GW/2,py+72);ctx.fillStyle="#888";ctx.font="12px 'Courier New',monospace";ctx.fillText("Оноо",GW/2,py+95);ctx.fillStyle="#FFD700";ctx.font="bold 36px 'Courier New',monospace";ctx.fillText(String(g.score),GW/2,py+135);ctx.fillStyle="#888";ctx.font="12px 'Courier New',monospace";ctx.fillText(`Шилдэг: ${Math.max(g.score,best)}`,GW/2,py+160);ctx.fillStyle=`rgba(255,255,255,${.5+Math.sin(Date.now()/400)*.3})`;ctx.font="12px 'Courier New',monospace";ctx.fillText("Дахин тоглохын тулд дар",GW/2,py+200);if(sRef.current==="dead")requestAnimationFrame(drawDead);};

  return(
    <div style={cs.gameWrap}>
      <div style={{display:"flex",gap:8,maxWidth:GW,width:"100%",marginBottom:8}}>
        <button style={cs.backLink} onClick={onExit}>← ЦЭС</button>
        <button style={cs.backLink} onClick={onBack}>🎨 АВАТАР</button>
      </div>
      <div style={cs.canvasBox}>
        <canvas ref={cvRef} width={GW} height={GH} onClick={jump} onTouchStart={e=>{e.preventDefault();jump();}}
          style={{display:"block",cursor:"pointer",maxWidth:"100%",height:"auto",borderRadius:12}}/>
      </div>
      <p style={{color:"#555",fontSize:12,marginTop:12,fontFamily:"'Courier New',monospace"}}>SPACE / TAP</p>
    </div>
  );
}

const cs:Record<string,React.CSSProperties>={
  wrap:{minHeight:"100vh",background:"linear-gradient(160deg,#0a0a1a,#111133 40%,#1a0a2e)",fontFamily:"'Segoe UI',sans-serif",color:"#fff",display:"flex",justifyContent:"center"},
  inner:{maxWidth:420,width:"100%",padding:"20px 16px"},
  backLink:{background:"none",border:"none",color:"#6a8cbc",fontSize:13,cursor:"pointer",fontFamily:"'Courier New',monospace",padding:0},
  title:{fontSize:24,fontWeight:900,letterSpacing:6,margin:"8px 0 4px",background:"linear-gradient(90deg,#FFD700,#FF8C00)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"},
  preview:{width:180,height:180,borderRadius:20,background:"rgba(255,255,255,0.03)",border:"1px solid rgba(255,255,255,0.06)"},
  tabRow:{display:"flex",gap:6,justifyContent:"center",marginBottom:16},
  tab:{display:"flex",flexDirection:"column" as const,alignItems:"center",gap:2,padding:"8px 16px",borderRadius:10,border:"1px solid rgba(255,255,255,0.06)",background:"rgba(255,255,255,0.03)",color:"#888",cursor:"pointer"},
  tabOn:{background:"rgba(255,215,0,0.1)",borderColor:"rgba(255,215,0,0.3)",color:"#FFD700"},
  ctrl:{background:"rgba(255,255,255,0.02)",borderRadius:16,border:"1px solid rgba(255,255,255,0.05)",padding:16,marginBottom:16,minHeight:120},
  playBtn:{width:"100%",padding:"16px",borderRadius:14,border:"none",background:"linear-gradient(135deg,#FFD700,#FF8C00)",color:"#000",fontSize:18,fontWeight:900,letterSpacing:3,cursor:"pointer"},
  gameWrap:{minHeight:"100vh",background:"linear-gradient(160deg,#0a0a1a,#111133 40%,#1a0a2e)",fontFamily:"'Segoe UI',sans-serif",display:"flex",flexDirection:"column" as const,alignItems:"center",padding:"12px 16px"},
  canvasBox:{borderRadius:14,overflow:"hidden",boxShadow:"0 0 40px rgba(255,215,0,0.1),0 8px 32px rgba(0,0,0,0.6)",border:"2px solid rgba(255,215,0,0.2)"},
};
