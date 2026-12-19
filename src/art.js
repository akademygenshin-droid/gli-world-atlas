const MAP_W=690, MAP_H=590;
const BORDER=[[41,361],[66,294],[107,218],[151,145],[216,87],[290,46],[368,30],[450,45],[520,73],[582,129],[629,184],[650,264],[641,346],[612,419],[559,480],[481,521],[400,547],[315,554],[235,542],[156,513],[95,466],[54,415]];
function seeded(seed){return()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296}}
function path(c,pts,close=true){c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));if(close)c.closePath();return c}
function smooth(c,pts,close=true){c.beginPath();if(close){const last=pts.at(-1),first=pts[0];c.moveTo((last[0]+first[0])/2,(last[1]+first[1])/2)}else c.moveTo(...pts[0]);for(let i=close?0:1;i<pts.length;i++){const p=pts[i],n=pts[(i+1)%pts.length];if(!close&&i===pts.length-1)c.lineTo(...p);else c.quadraticCurveTo(...p,(p[0]+n[0])/2,(p[1]+n[1])/2)}if(close)c.closePath();return c}
function setupCanvas(canvas,w,h){const r=Math.min(2,window.devicePixelRatio||1);canvas.width=w*r;canvas.height=h*r;const c=canvas.getContext("2d");c.scale(r,r);return c}
function texture(c,w,h,r,count,alpha=.16){for(let i=0;i<count;i++){c.fillStyle=r()<.45?'rgba(26,26,17,'+alpha+')':'rgba(250,237,196,'+(alpha*.6)+')';const s=r()*1.8+.2;c.fillRect(r()*w,r()*h,s,r()*1.8+.2)}}
function road(c,pts,w=3){smooth(c,pts,false);c.strokeStyle='#4b4b37';c.lineWidth=w+1.4;c.stroke();c.strokeStyle='#b2a57d';c.lineWidth=w;c.stroke();c.strokeStyle='#d3c4a0';c.lineWidth=.25;c.stroke()}
function tree(c,x,y,s,r){c.save();c.translate(x,y);c.scale(s,s);c.shadowColor='#20251c88';c.shadowBlur=2;c.shadowOffsetX=1;c.shadowOffsetY=1;c.fillStyle='#28372b';path(c,[[0,-11],[-4,-3],[-1.5,-4],[-6,2],[-2,1],[-7,6],[7,6],[2,1],[6,2],[1.5,-4],[4,-3]]).fill();c.shadowBlur=0;c.shadowOffsetX=0;c.shadowOffsetY=0;c.fillStyle=r()<.5?'#5e6f4f':'#485e46';path(c,[[0,-10],[-3.4,-3],[-.6,-4],[-5,2],[-1,1],[-6,5],[0,4]]).fill();c.strokeStyle='#8c9270';c.lineWidth=.3;c.beginPath();c.moveTo(0,-10);c.lineTo(0,5);c.stroke();c.fillStyle='#675a3d';c.fillRect(-.65,5,1.3,2.1);c.restore()}
function house(c,x,y,w,h,ang=0,style=0,r=Math.random){c.save();c.translate(x,y);c.rotate(ang);c.shadowColor='#29271f88';c.shadowBlur=2;c.shadowOffsetX=2;c.shadowOffsetY=2;const roof=['#514d42','#674d3a','#473d35','#777469','#6a6754'][style%5];c.fillStyle='#262c27';c.fillRect(-w/2-1,-h/2-1,w+2,h+2);c.shadowBlur=0;c.shadowOffsetX=0;c.shadowOffsetY=0;c.fillStyle=roof;c.fillRect(-w/2,-h/2,w,h);c.fillStyle='#95896d';c.globalAlpha=.35;c.fillRect(-w/2,-h/2,w/2,h);c.globalAlpha=1;c.strokeStyle='#9c8b6a';c.lineWidth=.5;c.beginPath();c.moveTo(0,-h/2);c.lineTo(0,h/2);c.stroke();c.strokeStyle='#272e28';c.lineWidth=.25;for(let i=-h/2+2;i<h/2;i+=2){c.beginPath();c.moveTo(-w/2,i);c.lineTo(w/2,i);c.stroke()}c.fillStyle='#34382e';c.fillRect(w/4,-h/3,1.5,2.5);if(w>8){c.fillStyle='#d8b979';c.fillRect(-w/2+1,h/2-1.6,2,1)}c.restore()}
function ruin(c,x,y,s=1){c.save();c.translate(x,y);c.scale(s,s);c.strokeStyle='#444b43';c.lineWidth=3;c.setLineDash([6,3,2,1]);c.strokeRect(-11,-7,22,14);c.setLineDash([]);c.fillStyle='#73776a';for(let i=0;i<5;i++){c.fillRect(-9+i*4,-8,2,2);c.fillRect(-7+i*3,5,2,2)}c.restore()}
function drawWorld(canvas){
 const c=setupCanvas(canvas,MAP_W,MAP_H),r=seeded(90405);
 let grad=c.createRadialGradient(345,290,95,345,290,500);grad.addColorStop(0,'#828473');grad.addColorStop(.55,'#737b72');grad.addColorStop(1,'#383f3d');c.fillStyle=grad;c.fillRect(0,0,690,590);
 for(let i=0;i<230;i++){const x=r()*690,y=r()*590,sz=15+r()*65;const g=c.createRadialGradient(x,y,0,x,y,sz);g.addColorStop(0,'#d7dcce15');g.addColorStop(1,'#d7dcce00');c.fillStyle=g;c.fillRect(x-sz,y-sz,sz*2,sz*2)}
 c.save();smooth(c,BORDER);c.clip();const land=c.createRadialGradient(340,260,50,340,260,380);land.addColorStop(0,'#b3a98a');land.addColorStop(.65,'#92977a');land.addColorStop(1,'#687963');c.fillStyle=land;c.fillRect(0,0,690,590);
 for(let i=0;i<160;i++){const x=r()*690,y=r()*590,s=r()*38+8;const g=c.createRadialGradient(x,y,0,x,y,s);g.addColorStop(0,r()<.5?'#dbc5a126':'#44594326');g.addColorStop(1,'#00000000');c.fillStyle=g;c.fillRect(x-s,y-s,s*2,s*2)}
 texture(c,690,590,r,33000,.13);
 // Contour hachures and open pasture.
 c.strokeStyle='#4f604742';c.lineWidth=.4;for(let i=0;i<1250;i++){let x=r()*690,y=r()*590;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+2,y-2,x+4+r()*5,y-2+r()*3);c.stroke()}
 const woods=[[134,336,62,128],[172,224,45,59],[177,451,51,56],[246,488,60,21],[340,521,51,22],[449,488,88,32],[562,451,51,46],[620,330,31,76],[607,204,30,61],[563,110,45,20],[451,72,48,21],[315,78,43,23],[241,107,39,22],[195,153,43,25],[116,275,37,48]];
 for(const [x,y,rx,ry] of woods){for(let i=0;i<Math.floor(rx*ry/13);i++){const angle=r()*Math.PI*2,rad=Math.sqrt(r()),px=x+Math.cos(angle)*rx*rad,py=y+Math.sin(angle)*ry*rad;tree(c,px,py,.55+r()*.7,r)}}
 // Fields in the southeastern quadrant.
 c.save();c.translate(458,388);c.rotate(-.08);for(let row=0;row<5;row++){for(let col=0;col<6;col++){const x=-100+col*28+(r()-.5)*5,y=-58+row*25+(r()-.5)*4,w=25+r()*3,h=21+r()*2;c.fillStyle=['#a4a17d','#92966c','#a5aa80','#b3ac7f','#827d5f'][Math.floor(r()*5)];c.fillRect(x,y,w,h);c.strokeStyle='#636d56';c.lineWidth=.6;c.strokeRect(x,y,w,h);for(let k=3;k<w;k+=3){c.beginPath();c.moveTo(x+k,y);c.lineTo(x+k,y+h);c.strokeStyle='#4c543831';c.stroke()}}}c.restore();
 // River and dry branch based on the canonical map.
 const river=[[547,80],[530,125],[516,166],[493,202],[480,225],[467,271],[434,299],[399,313],[363,333],[333,361],[301,389],[259,423],[211,454],[174,478],[157,508],[135,515]];
 smooth(c,river,false);c.strokeStyle='#4e5e56';c.lineWidth=8;c.stroke();c.strokeStyle='#849b8e';c.lineWidth=5;c.stroke();c.strokeStyle='#b0b9a2';c.lineWidth=1.2;c.stroke();
 smooth(c,[[480,225],[519,246],[540,279],[576,279],[608,291]],false);c.strokeStyle='#8e8871';c.lineWidth=6;c.stroke();c.strokeStyle='#655e4c';c.lineWidth=.7;c.setLineDash([2,4]);c.stroke();c.setLineDash([]);
 const roads=[[[406,45],[405,100],[408,145],[391,184],[382,227],[368,272],[345,315],[365,345],[333,377]],[[405,142],[459,164],[477,191],[481,225],[519,225],[553,251],[590,272]],[[381,179],[345,191],[295,188],[253,211],[237,236],[260,267],[292,285],[350,321]],[[405,143],[356,140],[304,123],[287,90]],[[401,210],[429,226],[479,226]],[[381,227],[406,258],[448,276],[485,305]],[[365,345],[345,400],[334,468],[321,536]],[[365,345],[316,385],[264,421],[195,466],[152,479]],[[230,236],[205,271],[196,306]],[[481,225],[504,186],[522,155],[530,110]],[[443,277],[478,311],[542,334],[588,350]],[[365,345],[409,353],[471,360],[552,373]]];
 roads.forEach((p,i)=>road(c,p,i<3?4:2.1));
 // Dense settlement follows the approximate urban footprint rather than invented named streets.
 const town=[[[285,126],[372,180]],[[323,170],[378,235]],[[392,157],[472,207]],[[399,231],[466,287]],[[480,145],[515,190]],[[496,200],[586,266]],[[260,195],[327,252]],[[329,248],[371,294]],[[540,270],[593,302]],[[245,367],[278,397]]];
 for(const [[a,b],[d,e]] of town)for(let i=0;i<Math.floor((d-a)*(e-b)/105);i++){const x=a+r()*(d-a),y=b+r()*(e-b);house(c,x,y,4+r()*4,7+r()*5,(r()-.5)*.8,Math.floor(r()*5),r)}
 roads.forEach((p,i)=>road(c,p,i<3?2.1:1.2));
 c.save();c.strokeStyle='#4c473a65';c.lineWidth=.25;for(const p of roads){for(let j=1;j<p.length;j++){let [a,b]=p[j-1],[d,e]=p[j];let n=Math.hypot(d-a,e-b);for(let k=1;k<n;k+=4){let t=k/n,x=a+(d-a)*t,y=b+(e-b)*t; c.beginPath();c.moveTo(x-1,y-.5);c.lineTo(x+1,y+.5);c.stroke()}}}c.restore();
 // Landmark vignettes are illustrative architectural renderings.
 house(c,256,388,14,24,.27,1);house(c,267,390,7,10,.27,0);
 house(c,223,221,17,29,-.06,2);house(c,219,208,9,10,-.06,0);house(c,230,206,6,9,-.06,1);
 c.fillStyle='#514c40';c.strokeStyle='#e2d4a0';c.lineWidth=.6;path(c,[[223,196],[219,208],[227,208]]).fill();c.stroke();
 house(c,285,237,17,13,.4,0);house(c,291,247,11,7,.4,0);
 house(c,417,124,11,14,.1,2);c.beginPath();c.arc(417,122,5.5,0,Math.PI*2);c.fillStyle='#696d61';c.fill();c.strokeStyle='#c2b993';c.stroke();c.beginPath();c.moveTo(412,123);c.lineTo(423,119);c.stroke();
 for(let i=0;i<4;i++){house(c,551+i*10,258+i*2,9,21,.14,0);if(i===2){c.fillStyle='#4a4640';c.fillRect(565,247,3,9)}}
 house(c,449,169,9,12,.05,2);
 for(let i=0;i<5;i++){const x=222+i*11,y=344+(i%2)*13;c.save();c.translate(x,y);c.fillStyle='#62533d';c.fillRect(-2,-3,4,8);c.strokeStyle='#cfc3a0';c.lineWidth=.8;for(let j=0;j<4;j++){c.rotate(Math.PI/2);c.strokeRect(0,-8,1.5,7)}c.restore()}
 ruin(c,130,394,.6);
 for(let i=0;i<15;i++){c.fillStyle='#7d7a67';c.fillRect(143+(i%5)*4,223+Math.floor(i/5)*5,1.4,2.8)}
 c.fillStyle='#716f60';c.fillRect(423,224,28,5);c.strokeStyle='#cec29c';c.lineWidth=.7;c.strokeRect(423,224,28,5);
 c.restore();
 // Broken structures beyond the city; locations are not exact.
 for(let i=0;i<19;i++){const a=r()*Math.PI*2;const x=345+Math.cos(a)*323,y=290+Math.sin(a)*270;ruin(c,x,y,.5+r()*.7)}
 texture(c,690,590,r,11000,.11);
 c.strokeStyle='#d8ceac55';c.lineWidth=.7;c.strokeRect(8,8,674,574);c.strokeRect(13,13,664,564);
 
}
function drawOverlay(canvas,layers,isOriginal){const c=setupCanvas(canvas,690,590);if(layers.has('danger')){c.save();c.beginPath();c.rect(0,0,690,590);const pts=BORDER;c.moveTo(...pts[0]);for(let i=1;i<pts.length;i++)c.lineTo(...pts[i]);c.closePath();c.fillStyle='rgba(37,54,59,.24)';c.fill('evenodd');c.restore()}
 if(layers.has('anomaly')||layers.has('danger')){const r=seeded(807);for(let i=0;i<75;i++){let a=r()*Math.PI*2,x=345+Math.cos(a)*(321+r()*68),y=290+Math.sin(a)*(267+r()*55),s=16+r()*40;const g=c.createRadialGradient(x,y,0,x,y,s);g.addColorStop(0,'rgba(200,218,216,.14)');g.addColorStop(1,'rgba(210,223,221,0)');c.fillStyle=g;c.fillRect(x-s,y-s,s*2,s*2)}}
 if(layers.has('wall')){c.save();smooth(c,BORDER);c.setLineDash([11,13,4,9]);c.strokeStyle='#736d5b';c.lineWidth=4;c.stroke();c.strokeStyle='#b7ac8e';c.lineWidth=1.2;c.stroke();c.restore()}
 if(layers.has('barrier')){c.save();smooth(c,BORDER);c.shadowColor='#d5efff';c.shadowBlur=15;c.strokeStyle='#d4eced82';c.lineWidth=4.5;c.stroke();c.shadowBlur=5;c.strokeStyle='#f1f3de';c.lineWidth=1.6;c.stroke();c.restore()}
}
const FW=1180,FH=990;
const R1=[
{id:'tangnisir',name:'Комната тангнисира',rect:[106,130,221,153]},
{id:'hall',name:'Общий зал',poly:[[327,130],[560,130],[560,207],[711,207],[711,542],[590,542],[590,577],[758,577],[758,623],[892,623],[892,831],[327,831],[327,677],[232,677],[232,577],[106,577],[106,283],[327,283],[327,431]],label:[452,422]},
{id:'entry',name:'Прихожая',rect:[561,130,150,77]},
{id:'dining',name:'Столовая',rect:[711,130,471,412]},
{id:'toilet',name:'Уборная',rect:[106,577,126,100]},
{id:'tangniostr',name:'Комната тангниостра',rect:[106,677,221,154]},
{id:'storage',name:'Подсобка',rect:[758,542,134,81]},
{id:'kitchen',name:'Кухня',rect:[892,542,290,289]},
{id:'bath',name:'Баня',rect:[970,831,143,194]},
{id:'up',name:'Подъём на второй этаж',rect:[107,441,69,76],target:2},
{id:'down',name:'Спуск в подвал',rect:[586,763,72,67],target:0}
];
const R2=[...Array.from({length:5},(_,i)=>({id:'room-'+(i+1),name:'Комната '+(i+1),rect:[[106,339,556,757,974][i],130,[233,217,201,217,208][i],298]})),...Array.from({length:5},(_,i)=>({id:'room-'+(i+6),name:'Комната '+(i+6),rect:[[106,339,556,757,974][i],529,[233,217,201,217,208][i],302]})),{id:'corridor',name:'Общий коридор',rect:[106,428,1076,101]},{id:'down2',name:'Спуск на первый этаж',rect:[107,445,62,70],target:1}];
const FLOOR_W=1280,FLOOR_H=1080;
// Render material and architectural detail in world coordinates; interaction uses the unchanged room polygons.
function plank(c,x,y,w,h,r,tone=0){
 const wood=[['#33241a','#64452e','#3e2a1e'],['#3d2a1c','#755136','#4b3221'],['#463023','#805a3c','#513625'],['#3e2c21','#694832','#4d3325'],['#503724','#856045','#593d29']][Math.floor(r()*5)];
 const g=c.createLinearGradient(x,y,x,y+h);g.addColorStop(0,wood[0]);g.addColorStop(.18,wood[1]);g.addColorStop(.65,wood[1]);g.addColorStop(1,wood[2]);c.fillStyle=g;c.fillRect(x,y,w,h);
 c.save();c.beginPath();c.rect(x+1,y+1,w-2,h-2);c.clip();
 for(let k=0;k<11;k++){let yy=y+1+r()*(h-2),j=r()*3;c.strokeStyle=r()<.55?'#1f140d4f':'#c8986b35';c.lineWidth=.25+r()*.55;c.beginPath();c.moveTo(x+r()*8,yy);c.bezierCurveTo(x+w*.22,yy+j,x+w*.65,yy-j,x+w,yy+(r()-.5)*2);c.stroke()}
 if(r()<.22){const xx=x+w*(.25+r()*.55),yy=y+h*.5;for(let i=0;i<4;i++){c.strokeStyle=i===0?'#20150fc9':'#3324176e';c.lineWidth=.6;c.beginPath();c.ellipse(xx,yy,2+i*3.6,.55+i*.7,-.07,0,Math.PI*2);c.stroke()}}
 c.restore();c.strokeStyle='#26190f99';c.lineWidth=.8;c.strokeRect(x,y,w,h);c.fillStyle='#ba8e5b44';c.fillRect(x+1,y+1,w-2,.7);if(w>50){for(const xx of [x+4,x+w-4]){c.fillStyle='#21180e';c.beginPath();c.arc(xx,y+h/2,.65,0,Math.PI*2);c.fill()}}
}
function wall(c,a,b,d,e,w=9){c.save();const len=Math.hypot(d-a,e-b),ang=Math.atan2(e-b,d-a),r=seeded(350+Math.round(a*7+b*11+d*13+e));c.translate(a,b);c.rotate(ang);
 // Dark projected face and soft contact shadow.
 c.shadowColor='#090704d9';c.shadowBlur=18;c.shadowOffsetX=5;c.shadowOffsetY=8;c.fillStyle='#20150e';c.fillRect(-w/2,-w/2,len+w,w+7);c.shadowBlur=0;c.shadowOffsetX=c.shadowOffsetY=0;
 const g=c.createLinearGradient(0,-w/2-3,0,w/2+6);g.addColorStop(0,'#9e7751');g.addColorStop(.14,'#5e422c');g.addColorStop(.38,'#46301f');g.addColorStop(.68,'#2e1e14');g.addColorStop(1,'#130e0a');c.fillStyle=g;c.fillRect(-w/2,-w/2-3,len+w,w+9);
 c.fillStyle='#8e6945';c.fillRect(-w/2,-w/2-2,len+w,1);c.fillStyle='#271a11';c.fillRect(-w/2,w/2+3,len+w,2);for(let j=0;j<len;j+=12){c.strokeStyle='#1b110b8a';c.lineWidth=.6;c.beginPath();c.moveTo(j,-w/2);c.lineTo(j,w/2+2);c.stroke();c.fillStyle='#b28c62';c.fillRect(j+1,-w/2,1,1)}for(let i=0;i<10;i++){const x=r()*len,y=(r()-.5)*w;c.strokeStyle='#a17a5040';c.beginPath();c.moveTo(x,y);c.lineTo(Math.min(x+8+r()*22,len),y);c.stroke()}
 for(const x of [0,len]){const g2=c.createLinearGradient(x-w/2,0,x+w/2+2,0);g2.addColorStop(0,'#a17c53');g2.addColorStop(.3,'#68482f');g2.addColorStop(1,'#302016');c.fillStyle=g2;c.fillRect(x-w/2-2,-w/2-3,w+4,w+6);c.strokeStyle='#26180e';c.lineWidth=.9;c.strokeRect(x-w/2-2,-w/2-3,w+4,w+6)}c.restore()}
function windowArt(c,x,y,w,h){c.save();const horiz=w>h,len=Math.max(w,h);c.shadowColor='#142c3b99';c.shadowBlur=12;c.fillStyle='#101b23';c.fillRect(x-3,y-3,w+6,h+6);c.shadowBlur=0;c.fillStyle='#6c5135';c.fillRect(x-2,y-2,w+4,h+4);c.fillStyle='#182a38';c.fillRect(x,y,w,h);const n=Math.max(2,Math.round(len/21));for(let i=0;i<n;i++){const px=horiz?x+i*w/n:x,py=horiz?y:y+i*h/n,pw=horiz?w/n:h,ph=horiz?h:h/n;const x2=px+(horiz?0:0),y2=py;const gw=horiz?pw:w,gh=horiz?h:ph;const g=c.createLinearGradient(x2,y2,x2+gw,y2+gh);g.addColorStop(0,'#7daccb');g.addColorStop(.43,'#365876');g.addColorStop(1,'#152a3b');c.fillStyle=g;c.fillRect(x2+2,y2+2,Math.max(1,gw-4),Math.max(1,gh-4));c.fillStyle='#c1d7de83';c.fillRect(x2+3,y2+3,Math.max(1,gw-6),1.5)}c.strokeStyle='#bd9d6b';c.lineWidth=1;c.strokeRect(x-1,y-1,w+2,h+2);c.restore()}
function doorArt(c,x,y,w,h){c.save();const horiz=w>h;const g=c.createLinearGradient(x,y,x+w,y+h);g.addColorStop(0,'#20150f');g.addColorStop(.45,'#5e432b');g.addColorStop(1,'#21160f');c.fillStyle='#140f0b';c.fillRect(x-3,y-3,w+6,h+6);c.fillStyle=g;c.fillRect(x,y,w,h);c.strokeStyle='#bb945c';c.lineWidth=1.5;c.strokeRect(x+1,y+1,w-2,h-2);c.strokeStyle='#2b1c10';c.lineWidth=1;const n=Math.max(2,Math.round(Math.max(w,h)/14));for(let i=1;i<n;i++){c.beginPath();if(horiz){c.moveTo(x+i*w/n,y+1);c.lineTo(x+i*w/n,y+h-1)}else{c.moveTo(x+1,y+i*h/n);c.lineTo(x+w-1,y+i*h/n)}c.stroke()}c.fillStyle='#d7b075';if(horiz)c.fillRect(x+w*.7,y+h*.5,3,2);else c.fillRect(x+w*.55,y+h*.7,2,3);c.restore()}
function furniture(c,x,y,w,h,color='#765137'){c.save();const r=seeded(Math.round(x*3+y*7+w));c.shadowColor='#0d0805dd';c.shadowBlur=11;c.shadowOffsetX=4;c.shadowOffsetY=7;c.fillStyle='#1b130d';c.fillRect(x-2,y-2,w+4,h+4);c.shadowBlur=0;c.shadowOffsetX=c.shadowOffsetY=0;const g=c.createLinearGradient(x,y,x+w,y+h);g.addColorStop(0,'#a57b50');g.addColorStop(.15,color);g.addColorStop(.8,color);g.addColorStop(1,'#332319');c.fillStyle=g;c.fillRect(x,y,w,h);c.strokeStyle='#be9967';c.lineWidth=1.2;c.strokeRect(x+2,y+2,w-4,h-4);c.strokeStyle='#261a1166';for(let i=6;i<w;i+=8){c.beginPath();c.moveTo(x+i,y+2);c.lineTo(x+i,h+y-2);c.stroke()}for(let i=0;i<20;i++){c.strokeStyle=r()<.5?'#cf9c6440':'#29190f6b';c.lineWidth=.4;const xx=x+3+r()*Math.max(2,w-6),yy=y+3+r()*Math.max(2,h-6);c.beginPath();c.moveTo(xx,yy);c.quadraticCurveTo(xx+.7,Math.min(yy+6,y+h-2),xx,Math.min(yy+12,y+h-2));c.stroke()}c.restore()}
function bed(c,x,y,w,h){furniture(c,x,y,w,h,'#573c28');c.save();c.shadowColor='#0c0805aa';c.shadowBlur=4;const g=c.createLinearGradient(x,y,x+w,y);g.addColorStop(0,'#5a5849');g.addColorStop(.23,'#b2aa86');g.addColorStop(.75,'#867a5f');g.addColorStop(1,'#4a4032');c.fillStyle=g;c.fillRect(x+6,y+6,w-12,h-13);c.shadowBlur=0;c.fillStyle='#afa99a';c.strokeStyle='#736957';c.lineWidth=1.4;c.beginPath();c.roundRect(x+11,y+9,w-22,h*.21,5);c.fill();c.stroke();const cover=c.createLinearGradient(x+6,y+h*.28,x+w-6,y+h-8);cover.addColorStop(0,'#695246');cover.addColorStop(.43,'#92745a');cover.addColorStop(1,'#443927');c.fillStyle=cover;c.fillRect(x+7,y+h*.32,w-14,h*.58);c.strokeStyle='#c5ac7a55';for(let i=0;i<7;i++){c.beginPath();const yy=y+h*.35+i*h*.074;c.moveTo(x+8,yy);c.bezierCurveTo(x+w*.25,yy-1,x+w*.8,yy+2,x+w-9,yy);c.stroke()}c.fillStyle='#574033';c.fillRect(x+4,y+h-12,w-8,5);c.restore()}
function sofa(c,x,y,w,h){furniture(c,x,y,w,h,'#544936');c.fillStyle='#263b33';c.beginPath();c.roundRect(x+2,y+2,w-4,h-4,4);c.fill();for(let i=0;i<3;i++){const xx=x+6+i*(w-12)/3;let g=c.createLinearGradient(xx,y+5,xx,y+h-3);g.addColorStop(0,'#899680');g.addColorStop(.42,'#617760');g.addColorStop(1,'#394b3c');c.fillStyle=g;c.beginPath();c.roundRect(xx+1,y+4,(w-12)/3-2,h-7,3);c.fill();c.strokeStyle='#24372e';c.stroke()}c.fillStyle='#75816b';c.fillRect(x+3,y+2,w-6,3)}
function cabinet(c,x,y,w,h){furniture(c,x,y,w,h,'#67462e');c.strokeStyle='#241711';c.lineWidth=1;c.strokeRect(x+3,y+3,w-6,h-6);c.fillStyle='#d6b176';c.beginPath();c.arc(x+w*.5,y+h*.58,1.7,0,Math.PI*2);c.fill()}
function rug(c,x,y,w,h){c.save();c.shadowBlur=5;c.shadowColor='#120b07a6';c.shadowOffsetY=2;c.fillStyle='#33231d';c.fillRect(x-1,y-1,w+2,h+2);c.shadowBlur=0;c.shadowOffsetY=0;const g=c.createLinearGradient(x,y,x+w,y+h);g.addColorStop(0,'#3d392b');g.addColorStop(.4,'#57402e');g.addColorStop(1,'#322b24');c.fillStyle=g;c.fillRect(x,y,w,h);c.strokeStyle='#b29363';c.lineWidth=1.8;c.strokeRect(x+4,y+4,w-8,h-8);c.strokeStyle='#7a694a';c.strokeRect(x+10,y+10,w-20,h-20);for(let yy=y+20;yy<y+h-10;yy+=13){for(let xx=x+20;xx<x+w-10;xx+=13){c.strokeStyle='#b082537e';path(c,[[xx,yy-4],[xx+4,yy],[xx,yy+4],[xx-4,yy]]).stroke();c.fillStyle='#967948a0';c.fillRect(xx-.75,yy-.75,1.5,1.5)}}c.strokeStyle='#bab08938';for(let i=1;i<w;i+=2){c.beginPath();c.moveTo(x+i,y);c.lineTo(x+i,y+h);c.lineWidth=.35;c.stroke()}c.strokeStyle='#ad956c';c.lineWidth=.65;for(let i=1;i<h;i+=3){c.beginPath();c.moveTo(x-3,y+i);c.lineTo(x+1,y+i);c.moveTo(x+w-1,y+i);c.lineTo(x+w+3,y+i);c.stroke()}c.restore()}
function candle(c,x,y,s=52){c.save();const g=c.createRadialGradient(x,y,0,x,y,s);g.addColorStop(0,'#ffdd986f');g.addColorStop(.1,'#ffc36d52');g.addColorStop(.43,'#eaa04425');g.addColorStop(1,'#f6b44800');c.globalCompositeOperation='screen';c.fillStyle=g;c.fillRect(x-s,y-s,s*2,s*2);c.globalCompositeOperation='source-over';c.shadowColor='#0b0805bb';c.shadowBlur=4;c.fillStyle='#2d2116';c.beginPath();c.arc(x,y,4.5,0,Math.PI*2);c.fill();c.shadowBlur=0;c.strokeStyle='#8b6c41';c.lineWidth=.9;c.stroke();c.fillStyle='#e9cfa0';c.fillRect(x-1.7,y-3,3.4,4);c.shadowColor='#ffb548';c.shadowBlur=8;c.fillStyle='#fff0bc';c.beginPath();c.ellipse(x,y-4,1.6,3.4,0,0,Math.PI*2);c.fill();c.restore()}
function stairs(c,x,y,w,h){c.save();c.shadowColor='#080604cc';c.shadowBlur=12;c.fillStyle='#1b130e';c.fillRect(x-2,y-2,w+4,h+4);c.shadowBlur=0;const rows=Math.floor(h/8);for(let i=0;i<rows;i++){const yy=y+i*8;const g=c.createLinearGradient(x,yy,x,yy+8);g.addColorStop(0,'#ae8455');g.addColorStop(.25,'#745034');g.addColorStop(1,'#23160f');c.fillStyle=g;c.fillRect(x+4,yy+1,w-8,7);c.fillStyle='#2f2014';c.fillRect(x+4,yy+7,w-8,1)}c.fillStyle='#8a6541';c.fillRect(x,y,4,h);c.fillRect(x+w-4,y,4,h);c.strokeStyle='#c29b67';c.lineWidth=1;c.strokeRect(x,y,w,h);c.restore()}
function hearth(c,x,y,w,h){c.save();c.shadowColor='#100b08cf';c.shadowBlur=8;c.fillStyle='#25201b';c.fillRect(x-3,y-3,w+6,h+6);c.shadowBlur=0;const r=seeded(921);for(let row=0;row<4;row++){for(let col=0;col<5;col++){let xx=x+col*w/5,yy=y+row*h/4;const g=c.createLinearGradient(xx,yy,xx+w/5,yy+h/4);g.addColorStop(0,'#938579');g.addColorStop(.3,'#74695d');g.addColorStop(1,'#423d35');c.fillStyle=g;c.fillRect(xx+.7,yy+.7,w/5-1.4,h/4-1.4)}}c.fillStyle='#1c100b';c.fillRect(x+w*.19,y+h*.23,w*.62,h*.58);c.fillStyle='#77351a';c.fillRect(x+w*.22,y+h*.57,w*.56,h*.19);for(let i=0;i<5;i++){const xx=x+w*.3+r()*w*.4,yy=y+h*.49+r()*h*.17;c.shadowColor='#ff9e32';c.shadowBlur=6;c.fillStyle=i%2?'#ffcb75':'#c55b24';path(c,[[xx-2,yy+5],[xx,yy-12*r()],[xx+2,yy+5]]).fill()}c.restore();candle(c,x+w/2,y+h/2,96)}
function plate(c,x,y){c.save();c.fillStyle='#30271c';c.beginPath();c.arc(x,y,8,0,Math.PI*2);c.fill();const g=c.createRadialGradient(x-2,y-2,1,x,y,7);g.addColorStop(0,'#b4b2a1');g.addColorStop(.8,'#8e8a77');g.addColorStop(1,'#d4d1b8');c.fillStyle=g;c.beginPath();c.arc(x,y,7,0,Math.PI*2);c.fill();c.strokeStyle='#4b4436';c.stroke();c.restore()}
function drawFloor(canvas,floor){let c=setupCanvas(canvas,FLOOR_W,FLOOR_H),r=seeded(314+floor);
 const bg=c.createRadialGradient(640,500,40,640,500,710);bg.addColorStop(0,'#40352a');bg.addColorStop(1,'#181b17');c.fillStyle=bg;c.fillRect(0,0,FLOOR_W,FLOOR_H);texture(c,FLOOR_W,FLOOR_H,r,15000,.09);
 c.save();c.beginPath();c.rect(106,130,1076,701);if(floor===1)c.rect(970,831,143,194);c.clip();
 for(let y=126;y<1030;y+=13){for(let x=95-r()*88;x<1187;){let w=83+r()*135;plank(c,x,y,w,12.8,r);x+=w}}
 texture(c,FLOOR_W,FLOOR_H,r,31000,.14);c.restore();
 if(floor===1){
 rug(c,381,280,245,148);rug(c,350,598,320,121);rug(c,783,236,295,205);rug(c,959,640,171,126);rug(c,164,712,108,87);
 furniture(c,411,148,57,13);cabinet(c,513,136,35,27);cabinet(c,148,291,29,20);cabinet(c,237,292,28,20);sofa(c,162,334,96,23);
 hearth(c,191,301,34,31);
 furniture(c,921,260,56,160);for(let i=0;i<4;i++){furniture(c,899,270+i*39,19,24);furniture(c,979,270+i*39,19,24)}furniture(c,937,234,24,21);furniture(c,937,424,24,21);for(let i=0;i<3;i++){plate(c,949,286+i*52);candle(c,949,304+i*40,65)}
 cabinet(c,1145,214,32,46);cabinet(c,1142,414,33,55);cabinet(c,238,637,30,31);cabinet(c,894,608,24,29);furniture(c,1133,635,49,143);for(let j=0;j<4;j++)plate(c,1156,652+j*28);
 furniture(c,780,554,95,23);for(let i=0;i<4;i++){c.fillStyle='#ad8a56';c.beginPath();c.arc(792+i*20,566,7,0,Math.PI*2);c.fill()}
 furniture(c,985,851,35,143);c.fillStyle='#5e4637';c.beginPath();c.ellipse(1080,964,23,36,0,0,2*Math.PI);c.fill();c.strokeStyle='#a7885c';c.lineWidth=2;c.stroke();
 bed(c,126,150,72,99);bed(c,126,697,71,107);furniture(c,119,615,31,33,'#777366');stairs(c,109,447,61,66);stairs(c,591,767,62,61);
 // Exact wall and partition arrangement from provided diagram.
 const W=[[106,130,1182,130],[106,130,106,831],[106,831,1182,831],[1182,130,1182,831],[327,130,327,431],[106,283,327,283],[561,130,561,207],[561,207,711,207],[711,130,711,542],[590,542,1182,542],[106,577,232,577],[232,577,232,677],[106,677,327,677],[327,677,327,831],[892,542,892,831],[758,542,758,623],[758,623,892,623],[970,831,970,1025],[1113,831,1113,1025],[970,1025,1113,1025]];W.forEach(v=>wall(c,...v));
 const doors=[[324,181,9,47],[625,122,24,15],[605,202,54,11],[708,269,9,147],[1004,537,27,10],[203,572,28,10],[324,730,10,49],[785,618,31,9],[888,666,14,48],[1110,989,12,35]];doors.forEach(v=>doorArt(c,...v));
 const windows=[[400,124,86,13],[591,128,12,24],[673,128,12,24],[755,124,126,15],[918,130,17,45],[967,124,151,15],[1148,278,33,124],[106,319,17,36],[1145,573,35,26],[417,785,20,45],[482,785,21,45],[747,785,22,45],[813,785,22,45]];windows.forEach(v=>windowArt(c,...v));
 [[130,165],[307,260],[376,156],[535,160],[584,166],[685,220],[742,170],[1149,180],[1162,509],[742,521],[126,552],[216,654],[307,714],[377,796],[563,801],[713,796],[864,683],[1147,787],[992,858],[1095,1000]].forEach(v=>candle(c,...v,64))
 }else{
 for(const room of R2.filter(v=>v.id.startsWith('room-'))){const [x,y,w,h]=room.rect;rug(c,x+w*.22,y+h*.34,w*.56,h*.31);candle(c,x+18,y+28,85);candle(c,x+w-18,y+h-22,85)}
 rug(c,214,453,900,51);stairs(c,112,448,53,62);
 const W=[[106,130,1182,130],[106,831,1182,831],[106,130,106,831],[1182,130,1182,831],[106,428,1182,428],[106,529,1182,529]];[339,556,757,974].forEach(x=>{W.push([x,130,x,428],[x,529,x,831])});W.forEach(v=>wall(c,...v,8));
 [149,251,375,478,582,684,808,910,1012,1114].forEach(x=>{windowArt(c,x,128,32,14);windowArt(c,x,817,32,14)});[[106,258,23,28],[1160,255,22,28],[106,655,24,28],[1158,642,24,35],[1152,470,30,12]].forEach(v=>windowArt(c,...v));[212,426,637,851,1065].forEach(x=>{doorArt(c,x,420,32,15);doorArt(c,x,523,32,15)});[197,380,565,750,935,1120].forEach(x=>candle(c,x,481,66));
 }
 c.strokeStyle='#b79f7340';c.lineWidth=1;c.strokeRect(35,32,1210,1016);
}
