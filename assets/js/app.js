(function(){
'use strict';
var $=function(s){return document.querySelector(s)};

/* ---------- catalogue (approximate stock figures: hp, 0-100 km/h s, top km/h, kg) ---------- */
var CARS={
  'Bugatti':{models:[
    {n:'Chiron',t:'hypercar',hp:1500,s:2.4,v:420,w:1995},
    {n:'Veyron',t:'hypercar',hp:1001,s:2.5,v:408,w:1888},
    {n:'Divo',t:'hypercar',hp:1500,s:2.4,v:380,w:1960},
    {n:'Tourbillon',t:'hypercar',hp:1800,s:2.0,v:445,w:1995}]},
  'Toyota':{models:[
    {n:'GR Supra',t:'coupe',hp:382,s:4.1,v:250,w:1550},
    {n:'GR86',t:'coupe',hp:228,s:6.1,v:226,w:1280},
    {n:'Corolla',t:'sedan',hp:169,s:8.5,v:200,w:1300},
    {n:'Camry',t:'sedan',hp:301,s:5.8,v:210,w:1600},
    {n:'Land Cruiser',t:'suv',hp:409,s:6.7,v:210,w:2500}]},
  'BMW':{models:[
    {n:'M2',t:'coupe',hp:453,s:4.1,v:250,w:1700},
    {n:'M3',t:'sedan',hp:503,s:3.5,v:250,w:1730},
    {n:'M4',t:'coupe',hp:503,s:3.5,v:250,w:1740},
    {n:'M5',t:'sedan',hp:717,s:3.5,v:250,w:2430},
    {n:'X5 M',t:'suv',hp:617,s:3.8,v:250,w:2370}]},
  'Ferrari':{models:[
    {n:'488 GTB',t:'supercar',hp:661,s:3.0,v:330,w:1475},
    {n:'F8 Tributo',t:'supercar',hp:710,s:2.9,v:340,w:1435},
    {n:'SF90 Stradale',t:'supercar',hp:986,s:2.5,v:340,w:1570},
    {n:'812 Superfast',t:'coupe',hp:789,s:2.9,v:340,w:1525},
    {n:'Roma',t:'coupe',hp:612,s:3.4,v:320,w:1472},
    {n:'Purosangue',t:'suv',hp:715,s:3.3,v:310,w:2033}]},
  'Lamborghini':{models:[
    {n:'Aventador SVJ',t:'supercar',hp:770,s:2.8,v:350,w:1525},
    {n:'Huracán EVO',t:'supercar',hp:631,s:2.9,v:325,w:1422},
    {n:'Revuelto',t:'supercar',hp:1015,s:2.5,v:350,w:1772},
    {n:'Urus',t:'suv',hp:657,s:3.6,v:305,w:2200},
    {n:'Gallardo',t:'supercar',hp:562,s:3.7,v:325,w:1410}]}
};
var TYPE_LABEL={hypercar:'Hypercar',supercar:'Mid-engine supercar',coupe:'Coupe',sedan:'Sedan',suv:'SUV'};

/* ---------- body shapes, drawn facing right (rear at left) ---------- */
var TYPES={
  sedan:{wb:[205,595],h:62,
    body:'M58 214C58 190 66 180 96 176L206 160C240 116 292 94 352 92L476 92C528 94 568 120 606 156L702 172C736 178 750 196 750 214L750 230L58 230Z',
    glass:'M236 158C262 122 300 104 352 102L476 102C520 104 554 126 586 156Z',
    doors:'M340 104L336 226M474 104L478 226M96 182L700 178',intake:'',
    sp:[100,175],hood:[636,162,9.5],hb:[606,156,702,172],hl:[694,183],tl:[60,190],grille:[716,204,34,20],mirror:[586,158]},
  coupe:{wb:[200,596],h:70,
    body:'M58 212C58 194 70 184 100 180L200 166C240 124 300 104 368 102L430 102C490 106 540 136 590 162L706 178C738 184 750 198 750 214L750 230L58 230Z',
    glass:'M240 164C272 130 312 114 368 112L430 112C478 116 520 140 566 162Z',
    doors:'M300 150L294 226M482 140L490 226M80 188L706 184',intake:'',
    sp:[104,179],hood:[630,168,7.8],hb:[590,162,706,178],hl:[698,188],tl:[60,193],grille:[718,206,32,18],mirror:[570,163]},
  supercar:{wb:[195,598],h:80,
    body:'M54 206C54 192 70 186 100 184L190 176C250 150 330 126 400 120L460 120C500 124 540 142 580 160L690 186C730 192 752 202 752 216L752 230L54 230Z',
    glass:'M214 174C268 152 336 134 400 130L460 130C494 134 528 148 566 164Z',
    doors:'M310 168L300 226M470 140L494 226M70 192L700 190',intake:'M150 196L260 186L258 216L156 218Z',
    sp:[104,183],hood:[618,169,13],hb:[580,160,690,186],hl:[676,190],tl:[58,194],grille:[712,204,40,20],mirror:[568,164]},
  hypercar:{wb:[196,596],h:82,
    body:'M50 208C50 192 66 184 100 182L180 176C240 146 320 124 390 120L470 120C520 124 556 144 592 164L700 188C736 194 754 204 754 218L754 230L50 230Z',
    glass:'M204 176C256 150 326 130 390 128L470 128C514 132 552 150 584 166Z',
    doors:'M300 168L292 226M476 140L500 226M66 190L706 190',intake:'M140 192L250 184L248 216L146 218Z',
    sp:[104,181],hood:[620,170,12.5],hb:[592,164,700,188],hl:[682,193],tl:[56,194],grille:[708,206,44,18],mirror:[584,168]},
  suv:{wb:[200,600],h:52,
    body:'M60 214C60 190 66 160 80 130C86 100 96 86 126 84L520 84C556 88 580 116 604 150L704 168C738 174 750 192 750 214L750 230L60 230Z',
    glass:'M124 150C126 118 132 98 150 96L506 96C534 98 556 120 580 150Z',
    doors:'M300 98L296 226M480 98L484 226M70 168L700 166',intake:'',
    sp:[118,85],hood:[640,157,10],hb:[604,150,704,168],hl:[692,178],tl:[62,152],grille:[712,196,38,28],mirror:[584,152]}
};

/* ---------- option lists ---------- */
var COLORS=[
  {n:'Pearl White',v:'#F2F2EE'},{n:'Jet Black',v:'#15171B'},{n:'Nardo Grey',v:'#8A8D91'},{n:'Racing Red',v:'#D0202E'},
  {n:'Signal Orange',v:'#F26A1B'},{n:'Sunburst Yellow',v:'#F2C400'},{n:'Lime',v:'#8BC53F'},{n:'Racing Green',v:'#12503A'},
  {n:'Midnight Blue',v:'#14285B'},{n:'Electric Blue',v:'#1E6BFF'},{n:'Violet',v:'#6A2FA8'},{n:'Hot Pink',v:'#E8458C'},
  {n:'Teal',v:'#0F9C9A'},{n:'Bronze',v:'#8C6239'}];
var FINISHES=[{v:'gloss',l:'Gloss'},{v:'matte',l:'Matte'},{v:'metal',l:'Metallic'},{v:'chrome',l:'Chrome'},{v:'carbon',l:'Carbon'}];
var STRIPES=[{v:'none',l:'None'},{v:'side',l:'Side line'},{v:'double',l:'Double line'}];
var STRIPE_COLORS=[{n:'White',v:'#FFFFFF'},{n:'Black',v:'#111111'},{n:'Red',v:'#E01B2F'},{n:'Yellow',v:'#FFD400'}];
var RIM_STYLES=[{v:'five',l:'Five spoke'},{v:'multi',l:'Multi spoke'},{v:'mesh',l:'Mesh'},{v:'turbine',l:'Turbine'},{v:'disc',l:'Disc'}];
var RIM_COLORS=[{n:'Silver',v:'#C9CED6'},{n:'Gunmetal',v:'#4A4F58'},{n:'Gloss Black',v:'#16181C'},{n:'Gold',v:'#D3A93C'},
  {n:'Bronze',v:'#9A6B3A'},{n:'White',v:'#F3F4F6'},{n:'Red',v:'#D0202E'},{n:'Blue',v:'#2457D6'}];
var CALIPERS=[{n:'Red',v:'#E0222F'},{n:'Yellow',v:'#F5C400'},{n:'Blue',v:'#2563EB'},{n:'Orange',v:'#F26A1B'},{n:'Black',v:'#1A1C20'}];
var STAGES=[{v:0,l:'Stock',s:'factory'},{v:1,l:'Stage 1',s:'ECU remap +10%'},{v:2,l:'Stage 2',s:'+22%'},{v:3,l:'Stage 3',s:'+38%'}];
var INTAKES=[{v:0,l:'Stock'},{v:1,l:'Cold-air intake',s:'+2%'},{v:2,l:'Carbon airbox',s:'+3.5%'}];
var EXHAUSTS=[{v:0,l:'Stock'},{v:1,l:'Sport cat-back',s:'+3%'},{v:2,l:'Titanium system',s:'+5%'}];
var SPOILERS=[{v:'none',l:'None'},{v:'lip',l:'Lip'},{v:'duck',l:'Ducktail'},{v:'gt',l:'GT wing'}];
var AEROS=[{v:'carbon',l:'Carbon'},{v:'body',l:'Body colour'}];
var TINTS=[{v:'clear',l:'Clear'},{v:'light',l:'Light'},{v:'dark',l:'Dark'},{v:'black',l:'Blackout'}];
var HEADLIGHTS=[{n:'Warm white',v:'#FFF3D0'},{n:'Ice blue',v:'#BFE3FF'},{n:'Amber',v:'#FFB540'}];
var GLOWS=[{n:'Off',v:null},{n:'Blue',v:'#2F6BFF'},{n:'Purple',v:'#A24BFF'},{n:'Green',v:'#2BD96B'},{n:'Red',v:'#FF3347'},{n:'Pink',v:'#FF4FB0'}];
var BGS=[{v:'studio',l:'Studio'},{v:'night',l:'Night'},{v:'dusk',l:'Dusk'}];

var DEFAULT={brand:'Lamborghini',mi:1,color:'#F26A1B',finish:'gloss',stripe:'none',stripeColor:'#FFFFFF',
  rimStyle:'five',rimColor:'#4A4F58',rimSize:19,caliper:'#E0222F',
  stage:0,intake:0,exhaust:0,turbo:false,
  spoiler:'none',splitter:false,skirts:false,diffuser:false,scoop:false,carbonHood:false,aero:'carbon',drop:0,
  tint:'dark',headlight:'#FFF3D0',beams:false,glow:null,light:false,bg:'studio'};
var KEY='dream-garage-v1';
var state=Object.assign({},DEFAULT);
try{
  var saved=JSON.parse(localStorage.getItem(KEY)||'null');
  if(saved&&CARS[saved.brand]&&CARS[saved.brand].models[saved.mi]){Object.assign(state,saved)}
}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){}}
function model(){return CARS[state.brand].models[state.mi]}

/* ---------- colour helpers ---------- */
function hexRGB(c){c=c.replace('#','');if(c.length===3)c=c.split('').map(function(x){return x+x}).join('');return [0,2,4].map(function(i){return parseInt(c.slice(i,i+2),16)})}
function mix(a,b,t){var A=hexRGB(a),B=hexRGB(b);return '#'+A.map(function(v,i){return Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')}).join('')}

/* ---------- wheel ---------- */
function wheelSVG(cx,cy){
  var S=state,rimR=22+(S.rimSize-17)*2.2,c=S.rimColor,d=mix(c,'#000000',.45),l=mix(c,'#ffffff',.4),g='';
  g+='<g transform="translate('+cx+' '+cy+')">';
  g+='<circle r="44" fill="#101215"/><circle r="40.5" fill="none" stroke="#262b32" stroke-width="1.5"/>';
  g+='<circle r="'+(rimR+3)+'" fill="'+c+'"/><circle r="'+rimR+'" fill="#14161a"/>';
  g+='<circle r="'+(rimR-2)+'" fill="#5c626b"/><circle r="'+(rimR-9)+'" fill="#3a3e45"/>';
  g+='<rect x="-3" y="'+(-(rimR-2))+'" width="15" height="'+Math.max(10,rimR-12)+'" rx="3" fill="'+S.caliper+'" transform="rotate(38)"/>';
  var st=S.rimStyle,i,a,x,y;
  function pt(ang,r){return [Math.cos(ang*Math.PI/180)*r,Math.sin(ang*Math.PI/180)*r]}
  if(st==='five'){
    for(i=0;i<5;i++){a=i*72-90;var p=pt(a,rimR-1);
      g+='<path d="M0 0L'+p[0].toFixed(1)+' '+p[1].toFixed(1)+'" stroke="'+c+'" stroke-width="9" stroke-linecap="round"/>';
      g+='<path d="M0 0L'+p[0].toFixed(1)+' '+p[1].toFixed(1)+'" stroke="'+l+'" stroke-width="2" stroke-linecap="round" opacity=".55"/>'}
  }else if(st==='multi'){
    for(i=0;i<10;i++){var q=pt(i*36-90,rimR-1);g+='<path d="M0 0L'+q[0].toFixed(1)+' '+q[1].toFixed(1)+'" stroke="'+c+'" stroke-width="3.4" stroke-linecap="round"/>'}
  }else if(st==='mesh'){
    for(i=0;i<18;i++){var r2=pt(i*20,rimR-1);g+='<path d="M0 0L'+r2[0].toFixed(1)+' '+r2[1].toFixed(1)+'" stroke="'+c+'" stroke-width="1.6"/>'}
    g+='<circle r="'+(rimR*.45).toFixed(1)+'" fill="none" stroke="'+c+'" stroke-width="1.6"/><circle r="'+(rimR*.75).toFixed(1)+'" fill="none" stroke="'+c+'" stroke-width="1.6"/>';
  }else if(st==='turbine'){
    for(i=0;i<9;i++){a=i*40;var e=pt(a,rimR-1),m=pt(a-38,rimR*.7);
      g+='<path d="M0 0Q'+m[0].toFixed(1)+' '+m[1].toFixed(1)+' '+e[0].toFixed(1)+' '+e[1].toFixed(1)+'" fill="none" stroke="'+c+'" stroke-width="5.5" stroke-linecap="round"/>'}
  }else{
    g+='<circle r="'+(rimR-1)+'" fill="'+c+'"/><circle r="'+(rimR-4)+'" fill="none" stroke="'+d+'" stroke-width="1.2"/>';
    for(i=0;i<8;i++){var h=pt(i*45,rimR*.62);g+='<circle cx="'+h[0].toFixed(1)+'" cy="'+h[1].toFixed(1)+'" r="2.6" fill="#14161a"/>'}
  }
  g+='<circle r="8" fill="'+c+'" stroke="'+d+'"/><circle r="3.2" fill="'+d+'"/></g>';
  return g;
}

/* ---------- whole car ---------- */
function carSVG(){
  var S=state,m=model(),T=TYPES[m.t],drop=S.drop/60*14,col=S.color,cy=228,rx=T.wb[0],fx=T.wb[1];
  var aero=S.aero==='carbon'?'#15171b':mix(col,'#000000',.2),edge='rgba(0,0,0,.4)',fin=S.finish,stops;
  if(fin==='chrome'){stops=[['0','#f7f9fb'],['.28','#9aa3b0'],['.5','#e8ecf1'],['.72','#5d6672'],['1','#2c323b']].map(function(p){return [p[0],mix(p[1],col,.22)]})}
  else if(fin==='matte'){stops=[['0',mix(col,'#ffffff',.08)],['1',mix(col,'#000000',.3)]]}
  else if(fin==='carbon'){stops=[['0','#2a2d33'],['1','#0f1114']]}
  else{stops=[['0',mix(col,'#ffffff',.28)],['.45',col],['1',mix(col,'#000000',.42)]]}
  var gc={clear:['#b4cde3','#5f7a94'],light:['#56697d','#2b3a4a'],dark:['#1e2834','#0b1017'],black:['#0a0d12','#050709']}[S.tint];
  var s='<defs>'+
   '<linearGradient id="bf" gradientUnits="userSpaceOnUse" x1="0" y1="84" x2="0" y2="232">'+stops.map(function(p){return '<stop offset="'+p[0]+'" stop-color="'+p[1]+'"/>'}).join('')+'</linearGradient>'+
   '<linearGradient id="sheen" gradientUnits="userSpaceOnUse" x1="50" y1="0" x2="760" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".2" stop-color="#fff" stop-opacity=".42"/><stop offset=".3" stop-color="#fff" stop-opacity="0"/><stop offset=".62" stop-color="#fff" stop-opacity="0"/><stop offset=".74" stop-color="#fff" stop-opacity=".28"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>'+
   '<linearGradient id="gl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+gc[0]+'"/><stop offset="1" stop-color="'+gc[1]+'"/></linearGradient>'+
   '<linearGradient id="beam" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="'+S.headlight+'" stop-opacity=".6"/><stop offset="1" stop-color="'+S.headlight+'" stop-opacity="0"/></linearGradient>'+
   '<pattern id="cf" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="8" height="8" fill="#16181c"/><rect width="4" height="4" fill="#262a31"/><rect x="4" y="4" width="4" height="4" fill="#262a31"/></pattern>'+
   '<filter id="b8" x="-20%" y="-80%" width="140%" height="260%"><feGaussianBlur stdDeviation="9"/></filter>'+
   '<filter id="b3" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3"/></filter>'+
   '<filter id="flake" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="1" seed="4"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 2.2 -1.1"/></filter>'+
   '<clipPath id="bc"><path d="'+T.body+'"/></clipPath><clipPath id="gc"><path d="'+T.glass+'"/></clipPath></defs>';

  s+='<ellipse cx="400" cy="274" rx="352" ry="9" fill="#000" opacity=".4" filter="url(#b3)"/>';
  if(S.glow){s+='<ellipse cx="400" cy="275" rx="320" ry="11" fill="'+S.glow+'" opacity=".9" filter="url(#b8)"/><ellipse cx="400" cy="272" rx="250" ry="3" fill="'+S.glow+'" filter="url(#b3)"/>'}

  s+='<g transform="translate(0 '+drop.toFixed(1)+')">';
  if(S.beams){var bx=T.hl[0]+26,by=T.hl[1];s+='<polygon points="'+bx+','+(by+3)+' 800,'+(by-50)+' 800,'+(by+80)+' '+bx+','+(by+14)+'" fill="url(#beam)"/>'}

  /* body */
  s+='<g clip-path="url(#bc)"><path d="'+T.body+'" fill="url(#bf)"/>';
  if(fin==='carbon')s+='<path d="'+T.body+'" fill="url(#cf)"/>';
  if(fin==='gloss'||fin==='metal'||fin==='chrome')s+='<rect x="40" y="70" width="730" height="170" fill="url(#sheen)"/>';
  if(fin==='matte')s+='<rect x="40" y="70" width="730" height="170" fill="url(#sheen)" opacity=".18"/>';
  if(fin==='metal')s+='<rect x="40" y="70" width="730" height="170" filter="url(#flake)" opacity=".4"/>';
  s+='<path d="'+T.doors+'" stroke="rgba(0,0,0,.38)" stroke-width="1.3" fill="none"/>';
  if(T.intake)s+='<path d="'+T.intake+'" fill="#0b0c0f"/>';
  if(S.stripe==='side')s+='<rect x="40" y="198" width="730" height="7" fill="'+S.stripeColor+'"/>';
  if(S.stripe==='double')s+='<rect x="40" y="195" width="730" height="3.5" fill="'+S.stripeColor+'"/><rect x="40" y="202" width="730" height="3.5" fill="'+S.stripeColor+'"/>';
  if(S.carbonHood){var b=T.hb;s+='<polygon points="'+b[0]+','+b[1]+' '+b[2]+','+b[3]+' '+b[2]+','+(b[3]+9)+' '+b[0]+','+(b[1]+9)+'" fill="url(#cf)"/>'}
  s+='<circle cx="'+rx+'" cy="'+(cy-drop).toFixed(1)+'" r="54" fill="#0b0c0e"/><circle cx="'+fx+'" cy="'+(cy-drop).toFixed(1)+'" r="54" fill="#0b0c0e"/></g>';
  s+='<path d="'+T.body+'" fill="none" stroke="'+edge+'" stroke-width="1.5"/>';

  /* glass, mirror, grille */
  s+='<path d="'+T.glass+'" fill="url(#gl)"/><polygon points="300,60 360,60 300,240 240,240" fill="#fff" opacity=".13" clip-path="url(#gc)"/><path d="'+T.glass+'" fill="none" stroke="'+edge+'" stroke-width="1.5"/>';
  s+='<rect x="'+T.mirror[0]+'" y="'+T.mirror[1]+'" width="16" height="9" rx="4" fill="url(#bf)" stroke="'+edge+'"/>';
  var gr=T.grille;s+='<rect x="'+gr[0]+'" y="'+gr[1]+'" width="'+gr[2]+'" height="'+gr[3]+'" rx="4" fill="#0b0c0f"/><path d="M'+(gr[0]+4)+' '+(gr[1]+gr[3]*.4)+'H'+(gr[0]+gr[2]-3)+'M'+(gr[0]+4)+' '+(gr[1]+gr[3]*.7)+'H'+(gr[0]+gr[2]-3)+'" stroke="#2a2e35" stroke-width="1.5"/>';

  /* body kit */
  if(S.skirts)s+='<path d="M'+(rx+56)+' 223L'+(fx-56)+' 223L'+(fx-56)+' 234L'+(rx+56)+' 236Z" fill="'+aero+'" stroke="'+edge+'"/>';
  if(S.diffuser)s+='<path d="M52 230L134 230L134 240L44 245Z" fill="'+aero+'" stroke="'+edge+'"/><path d="M70 231V243M86 231V242M102 231V241M118 231V240" stroke="rgba(255,255,255,.22)" stroke-width="1.5"/>';
  if(S.splitter)s+='<path d="M688 230L756 230L774 238L688 242Z" fill="'+aero+'" stroke="'+edge+'"/>';
  var sx=T.sp[0],sy=T.sp[1];
  if(S.spoiler==='lip')s+='<path d="M'+(sx-8)+' '+(sy+3)+'L'+(sx+30)+' '+(sy-1)+'L'+(sx+30)+' '+(sy+4)+'L'+(sx-8)+' '+(sy+8)+'Z" fill="'+aero+'" stroke="'+edge+'"/>';
  if(S.spoiler==='duck')s+='<path d="M'+(sx+34)+' '+(sy+2)+'L'+(sx+8)+' '+(sy-1)+'L'+(sx-12)+' '+(sy-12)+'L'+(sx-17)+' '+(sy-8)+'L'+(sx-4)+' '+(sy+5)+'Z" fill="'+aero+'" stroke="'+edge+'"/>';
  if(S.spoiler==='gt'){
    s+='<rect x="'+(sx+6)+'" y="'+(sy-26)+'" width="5" height="28" fill="#2a2d33"/><rect x="'+(sx+34)+'" y="'+(sy-26)+'" width="5" height="28" fill="#2a2d33"/>';
    s+='<path d="M'+(sx-24)+' '+(sy-42)+'L'+(sx+60)+' '+(sy-46)+'L'+(sx+60)+' '+(sy-24)+'L'+(sx-24)+' '+(sy-24)+'Z" fill="'+aero+'" stroke="'+edge+'"/><path d="M'+(sx-24)+' '+(sy-34)+'L'+(sx+60)+' '+(sy-38)+'" stroke="rgba(255,255,255,.35)" stroke-width="2"/>';
  }
  if(S.scoop){var h=T.hood;s+='<g transform="translate('+h[0]+' '+h[1]+') rotate('+h[2]+')"><polygon points="0,1 34,1 30,-9 6,-9" fill="'+aero+'" stroke="'+edge+'"/><polygon points="10,-1 28,-1 26,-6 12,-6" fill="#050607"/></g>'}

  /* lights and exhaust */
  var hl=T.hl,tl=T.tl,hp='M'+hl[0]+' '+hl[1]+'L'+(hl[0]+30)+' '+(hl[1]+5)+'L'+(hl[0]+28)+' '+(hl[1]+13)+'L'+(hl[0]+2)+' '+(hl[1]+7)+'Z';
  s+='<path d="'+hp+'" fill="'+S.headlight+'" opacity=".85" filter="url(#b3)"/><path d="'+hp+'" fill="'+S.headlight+'" stroke="rgba(0,0,0,.5)"/>';
  var tp='M'+tl[0]+' '+tl[1]+'L'+(tl[0]+18)+' '+tl[1]+'L'+(tl[0]+20)+' '+(tl[1]+10)+'L'+(tl[0]+2)+' '+(tl[1]+12)+'Z';
  s+='<path d="'+tp+'" fill="#ff2d44" opacity=".7" filter="url(#b3)"/><path d="'+tp+'" fill="#d9162d" stroke="rgba(0,0,0,.5)"/>';
  var er=4+(S.stage>=2?1.5:0);
  s+='<circle cx="82" cy="231" r="'+er+'" fill="#1a1c20" stroke="#c9ced6" stroke-width="1.6"/><circle cx="100" cy="231" r="'+er+'" fill="#1a1c20" stroke="#c9ced6" stroke-width="1.6"/>';
  s+='</g>';

  s+=wheelSVG(rx,cy)+wheelSVG(fx,cy);
  return s;
}

/* ---------- performance and cost ---------- */
function perf(){
  var m=model(),S=state,k={suv:1.3,hypercar:1.2,supercar:1.1,coupe:1,sedan:.9}[m.t];
  var mult=[1,1.10,1.22,1.38][S.stage]*(1+[0,.02,.035][S.intake]+[0,.03,.05][S.exhaust]+(S.turbo?.09:0));
  var hp=Math.round(m.hp*mult);
  var w=Math.round(m.w*(S.light?.95:1)+({none:0,lip:2,duck:4,gt:14}[S.spoiler])+(S.splitter?5:0)+(S.skirts?4:0)+(S.diffuser?7:0)-(S.carbonHood?8:0)+(S.rimSize-19)*4);
  var acc=Math.max(1.6,m.s*Math.pow(m.hp/hp,.62)*Math.pow(w/m.w,.5));
  var loss=({none:0,lip:.004,duck:.006,gt:.03}[S.spoiler])+(S.scoop?.006:0)+(S.splitter?.002:0)-(S.skirts?.004:0)-(S.diffuser?.004:0);
  var v=Math.min(520,Math.round(m.v*Math.pow(hp/m.hp,1/3)*(1-loss)));
  var hd=TYPES[m.t].h+S.drop/60*8+({none:0,lip:1,duck:2,gt:6}[S.spoiler])+(S.splitter?3:0)+(S.diffuser?3:0)+(S.skirts?1:0)-(S.rimSize-19)*.6-(w/m.w-1)*30;
  hd=Math.max(30,Math.min(99,Math.round(hd)));
  var c=({gloss:2200,matte:2800,metal:3200,chrome:6500,carbon:7800}[S.finish])*k;
  c+=[0,300,450][['none','side','double'].indexOf(S.stripe)];
  c+=(1400+(S.rimSize-17)*450)*({disc:.8,mesh:1.3}[S.rimStyle]||1)*k;
  c+=[0,900,3200,9500][S.stage]+[0,450,1400][S.intake]+[0,1800,6500][S.exhaust]+(S.turbo?7200:0);
  c+=({none:0,lip:350,duck:800,gt:3200}[S.spoiler])+(S.splitter?1200:0)+(S.skirts?1500:0)+(S.diffuser?2000:0)+(S.scoop?900:0)+(S.carbonHood?2800*k:0);
  c+=(S.drop>0?1400:0)+(S.tint==='clear'?0:350)+(S.glow?600:0)+(S.light?5000:0)+(S.headlight!==DEFAULT.headlight?400:0);
  return {hp:hp,acc:acc,v:v,hd:hd,w:w,cost:Math.round(c/100)*100};
}
function clamp01(x){return Math.max(0,Math.min(1,x))}
function signed(n,unit,dec){var t=Math.abs(n).toFixed(dec||0);return (n>0?'+':n<0?'−':'±')+t+(unit||'')}

function updateStats(){
  var m=model(),p=perf();
  var rows=[
    {k:'Power',v:p.hp,u:'hp',d:p.hp===m.hp?'Stock':signed(p.hp-m.hp,' hp'),b:p.hp/2400},
    {k:'0–100 km/h',v:p.acc.toFixed(1),u:'s',d:Math.abs(p.acc-m.s)<.05?'Stock':signed(p.acc-m.s,' s',1),b:(9-p.acc)/7.2},
    {k:'Top speed',v:p.v,u:'km/h',d:p.v===m.v?'Stock':signed(p.v-m.v,' km/h'),b:(p.v-180)/320},
    {k:'Handling',v:p.hd,u:'/100',d:'Balance index',b:p.hd/100}];
  $('#stats').innerHTML=rows.map(function(r){return '<div class="stat"><div class="k">'+r.k+'</div><div class="v">'+r.v+'<small>'+r.u+'</small></div><div class="d">'+r.d+'</div><div class="bar"><i style="width:'+Math.round(clamp01(r.b)*100)+'%"></i></div></div>'}).join('');
  $('#budget').textContent='$'+p.cost.toLocaleString('en-US');
  $('#carTitle').innerHTML='<span>'+state.brand+'</span> '+m.n;
  $('#carSub').textContent=TYPE_LABEL[m.t]+' · stock '+m.hp+' hp · about '+m.w.toLocaleString('en-US')+' kg';
}

/* ---------- UI plumbing ---------- */
var syncs=[];
function render(){
  $('#car').innerHTML=carSVG();
  $('#stage').setAttribute('data-bg',state.bg);
  syncs.forEach(function(f){f()});
  updateStats();
  save();
}
function section(parent,title){var h=document.createElement('h3');h.className='sec';h.textContent=title;parent.appendChild(h);var w=document.createElement('div');parent.appendChild(w);return w}
function chips(parent,title,key,opts){
  var w=section(parent,title);w.className='chips';w.setAttribute('role','group');w.setAttribute('aria-label',title);
  opts.forEach(function(o){
    var b=document.createElement('button');b.type='button';b.className='chip';
    b.innerHTML='<span>'+o.l+'</span>'+(o.s?'<small>'+o.s+'</small>':'');
    b.onclick=function(){state[key]=o.v;render()};
    w.appendChild(b);syncs.push(function(){b.setAttribute('aria-pressed',String(state[key]===o.v))});
  });
}
function swatches(parent,title,key,opts){
  var w=section(parent,title);w.className='sws';w.setAttribute('role','group');w.setAttribute('aria-label',title);
  opts.forEach(function(o){
    var b=document.createElement('button');b.type='button';b.className='sw'+(o.v===null?' off':'');
    if(o.v!==null)b.style.background=o.v;
    b.title=o.n;b.setAttribute('aria-label',o.n);
    b.onclick=function(){state[key]=o.v;render()};
    w.appendChild(b);syncs.push(function(){b.setAttribute('aria-pressed',String(state[key]===o.v))});
  });
}
function toggles(parent,title,list){
  var w=section(parent,title);w.className='chips';w.setAttribute('role','group');w.setAttribute('aria-label',title);
  list.forEach(function(o){
    var b=document.createElement('button');b.type='button';b.className='chip';
    b.innerHTML='<span>'+o.l+'</span>'+(o.s?'<small>'+o.s+'</small>':'');
    b.onclick=function(){state[o.k]=!state[o.k];render()};
    w.appendChild(b);syncs.push(function(){b.setAttribute('aria-pressed',String(!!state[o.k]))});
  });
}
function slider(parent,title,key,min,max,step,fmt){
  var w=section(parent,title);w.className='slider';
  var inp=document.createElement('input');inp.type='range';inp.id='r-'+key;inp.min=min;inp.max=max;inp.step=step;inp.setAttribute('aria-label',title);
  var out=document.createElement('output');out.setAttribute('for',inp.id);
  inp.oninput=function(){state[key]=Number(inp.value);render()};
  w.appendChild(inp);w.appendChild(out);
  syncs.push(function(){inp.value=state[key];out.textContent=fmt(state[key])});
}

var PANELS=[
 {id:'wrap',label:'Wrap',build:function(el){
   swatches(el,'Colour','color',COLORS);
   var lab=document.createElement('label');lab.className='custom';lab.innerHTML='Custom colour <input type="color" id="customColor">';
   el.appendChild(lab);var ci=lab.querySelector('input');
   ci.oninput=function(){state.color=ci.value;render()};
   syncs.push(function(){ci.value=state.color.length===7?state.color.toLowerCase():'#f26a1b'});
   chips(el,'Finish','finish',FINISHES);
   chips(el,'Stripes','stripe',STRIPES);
   swatches(el,'Stripe colour','stripeColor',STRIPE_COLORS);
 }},
 {id:'rims',label:'Rims',build:function(el){
   chips(el,'Style','rimStyle',RIM_STYLES);
   swatches(el,'Rim colour','rimColor',RIM_COLORS);
   slider(el,'Size','rimSize',17,22,1,function(v){return v+' inch'});
   swatches(el,'Brake calipers','caliper',CALIPERS);
 }},
 {id:'engine',label:'Engine',build:function(el){
   chips(el,'Tune','stage',STAGES);
   chips(el,'Air intake','intake',INTAKES);
   chips(el,'Exhaust','exhaust',EXHAUSTS);
   toggles(el,'Forced induction',[{k:'turbo',l:'Bigger turbos / supercharger',s:'+9% power'}]);
   var p=document.createElement('p');p.className='hint';p.textContent='Power, 0–100 and top speed update live in the read-out beside the car.';el.appendChild(p);
 }},
 {id:'body',label:'Body kit',build:function(el){
   chips(el,'Rear spoiler','spoiler',SPOILERS);
   toggles(el,'Aero parts',[{k:'splitter',l:'Front splitter'},{k:'skirts',l:'Side skirts'},{k:'diffuser',l:'Rear diffuser'},{k:'scoop',l:'Hood scoop'},{k:'carbonHood',l:'Carbon hood'}]);
   chips(el,'Aero finish','aero',AEROS);
   slider(el,'Suspension drop','drop',0,60,5,function(v){return v?v+' mm':'Stock'});
 }},
 {id:'extras',label:'Extras',build:function(el){
   chips(el,'Window tint','tint',TINTS);
   swatches(el,'Headlights','headlight',HEADLIGHTS);
   toggles(el,'Lights and weight',[{k:'beams',l:'Headlights on'},{k:'light',l:'Lightweight pack',s:'about 5% lighter'}]);
   swatches(el,'Underglow','glow',GLOWS);
   chips(el,'Backdrop','bg',BGS);
 }}
];
var activeTab='wrap';
function buildTabs(){
  var tabs=$('#tabs'),panels=$('#panels');
  PANELS.forEach(function(p){
    var t=document.createElement('button');t.type='button';t.className='tab';t.id='tab-'+p.id;t.setAttribute('role','tab');t.textContent=p.label;
    t.setAttribute('aria-controls','panel-'+p.id);
    t.onclick=function(){activeTab=p.id;showTab()};
    tabs.appendChild(t);
    var d=document.createElement('div');d.id='panel-'+p.id;d.setAttribute('role','tabpanel');d.setAttribute('aria-labelledby','tab-'+p.id);
    panels.appendChild(d);p.build(d);
  });
  showTab();
}
function showTab(){PANELS.forEach(function(p){
  $('#tab-'+p.id).setAttribute('aria-selected',String(p.id===activeTab));
  $('#panel-'+p.id).hidden=p.id!==activeTab})}

function buildBrands(){
  var w=$('#brands');w.innerHTML='';
  Object.keys(CARS).forEach(function(b){
    var el=document.createElement('button');el.type='button';el.className='brand';el.textContent=b;
    el.onclick=function(){state.brand=b;state.mi=0;buildModels();render()};
    w.appendChild(el);syncs.push(function(){el.setAttribute('aria-pressed',String(state.brand===b))});
  });
}
var modelSyncs=[];
function buildModels(){
  var w=$('#models');w.innerHTML='';
  CARS[state.brand].models.forEach(function(m,i){
    var el=document.createElement('button');el.type='button';el.className='mchip';el.textContent=m.n;
    el.onclick=function(){state.mi=i;render()};
    w.appendChild(el);
  });
}
syncs.push(function(){
  var kids=$('#models').children;
  for(var i=0;i<kids.length;i++)kids[i].setAttribute('aria-pressed',String(i===state.mi));
});

/* ---------- actions ---------- */
function pick(a){return a[Math.floor(Math.random()*a.length)]}
$('#btnRandom').onclick=function(){
  state.color=pick(COLORS).v;state.finish=pick(FINISHES).v;state.stripe=pick(STRIPES).v;state.stripeColor=pick(STRIPE_COLORS).v;
  state.rimStyle=pick(RIM_STYLES).v;state.rimColor=pick(RIM_COLORS).v;state.rimSize=17+Math.floor(Math.random()*6);state.caliper=pick(CALIPERS).v;
  state.stage=Math.floor(Math.random()*4);state.intake=Math.floor(Math.random()*3);state.exhaust=Math.floor(Math.random()*3);state.turbo=Math.random()>.6;
  state.spoiler=pick(SPOILERS).v;state.splitter=Math.random()>.5;state.skirts=Math.random()>.5;state.diffuser=Math.random()>.5;state.scoop=Math.random()>.7;state.carbonHood=Math.random()>.7;
  state.drop=5*Math.floor(Math.random()*13);state.glow=pick(GLOWS).v;state.tint=pick(TINTS).v;
  render();
};
$('#btnReset').onclick=function(){
  var b=state.brand,i=state.mi,bg=state.bg;
  Object.assign(state,DEFAULT);state.brand=b;state.mi=i;state.bg=bg;render();
};
function nameOf(list,v){for(var i=0;i<list.length;i++)if(list[i].v===v)return list[i].n||list[i].l;return v}
$('#btnCopy').onclick=function(){
  var m=model(),p=perf(),S=state,L=[];
  L.push('DREAM GARAGE BUILD: '+S.brand+' '+m.n);
  L.push('Paint: '+nameOf(COLORS,S.color)+', '+nameOf(FINISHES,S.finish)+(S.stripe!=='none'?', '+nameOf(STRIPES,S.stripe)+' in '+nameOf(STRIPE_COLORS,S.stripeColor):''));
  L.push('Rims: '+S.rimSize+'" '+nameOf(RIM_STYLES,S.rimStyle)+' in '+nameOf(RIM_COLORS,S.rimColor)+', '+nameOf(CALIPERS,S.caliper)+' calipers');
  L.push('Engine: '+nameOf(STAGES,S.stage)+', intake '+nameOf(INTAKES,S.intake)+', exhaust '+nameOf(EXHAUSTS,S.exhaust)+(S.turbo?', bigger turbos':''));
  var kit=[];if(S.spoiler!=='none')kit.push(nameOf(SPOILERS,S.spoiler)+' spoiler');if(S.splitter)kit.push('front splitter');if(S.skirts)kit.push('side skirts');if(S.diffuser)kit.push('rear diffuser');if(S.scoop)kit.push('hood scoop');if(S.carbonHood)kit.push('carbon hood');
  L.push('Body kit: '+(kit.length?kit.join(', '):'none')+(S.drop?', lowered '+S.drop+' mm':''));
  L.push('Extras: '+nameOf(TINTS,S.tint)+' tint'+(S.glow?', '+nameOf(GLOWS,S.glow)+' underglow':'')+(S.light?', lightweight pack':''));
  L.push('Estimated: '+p.hp+' hp, 0-100 km/h in '+p.acc.toFixed(1)+' s, top speed '+p.v+' km/h, mod budget about $'+p.cost.toLocaleString('en-US'));
  var text=L.join('\n'),box=$('#summary');box.textContent=text;box.hidden=false;
  var btn=$('#btnCopy');
  function done(msg){btn.textContent=msg;setTimeout(function(){btn.textContent='Copy build sheet'},2000)}
  try{
    navigator.clipboard.writeText(text).then(function(){done('Copied')},function(){selectBox(box);done('Select text below')});
  }catch(e){selectBox(box);done('Select text below')}
};
function selectBox(box){try{var r=document.createRange();r.selectNodeContents(box);var s=window.getSelection();s.removeAllRanges();s.addRange(r)}catch(e){}}

buildBrands();buildModels();buildTabs();render();
})();
