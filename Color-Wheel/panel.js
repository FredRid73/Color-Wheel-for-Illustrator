(function(){
var canvas=document.getElementById('wheel'),ctx=canvas.getContext('2d'),vEl=document.getElementById('val'),hex=document.getElementById('hex'),status=document.getElementById('status'),h=0,s=1,v=1,drag=false,target='fill',satEl=document.getElementById('sat'),busy=false,pending=false,rgb=[255,0,0],rule='free',angle=15,angleByRule={analog:15,split:30,tetra:30},active=0,dragIndex=0;
function offsets(){return ({free:[0],analog:[-2*angle,-angle,0,angle,2*angle],mono:[0,0,0,0,0],triad:[0,120,240],comp:[0,180],split:[0,180-angle,180+angle],tetra:[0,angle,180,180+angle],square:[0,90,180,270],shade:[0,0,0,0,0]})[rule];}
function baseIndex(){return rule==='analog'?2:0;}
function colors(){return offsets().map(function(o,i){return {h:(h+o+720)%360,s:rule==='mono'?s*(1-i*.2):s,v:rule==='shade'?v*(1-i*.2):v};});}
function hexOf(a){return '#'+a.map(function(n){return ('0'+n.toString(16)).slice(-2);}).join('').toUpperCase();}
function point(p){return [150+145*p.s*Math.cos(p.h*Math.PI/180),150+145*p.s*Math.sin(p.h*Math.PI/180)];}
function hsv(h,s,v){var f=function(n){var k=(n+h/60)%6;return Math.round(255*(v-v*s*Math.max(0,Math.min(k,4-k,1))));};return [f(5),f(3),f(1)];}
function render(){var im=ctx.createImageData(300,300),a=im.data;for(var y=0;y<300;y++)for(var x=0;x<300;x++){var dx=x+0.5-150,dy=y+0.5-150,r=Math.sqrt(dx*dx+dy*dy)/145;if(r>1)continue;var col=hsv((Math.atan2(dy,dx)*180/Math.PI+360)%360,r,v),i=(y*300+x)*4;a[i]=col[0];a[i+1]=col[1];a[i+2]=col[2];a[i+3]=255;}ctx.clearRect(0,0,300,300);ctx.putImageData(im,0,0);var ps=colors();ps.forEach(function(p,i){var q=point(p);if(ps.length>1&&rule!=='shade'){ctx.beginPath();ctx.moveTo(150,150);ctx.lineTo(q[0],q[1]);ctx.strokeStyle='rgba(0,0,0,.55)';ctx.lineWidth=1;ctx.stroke();}if(rule==='shade'&&i!==active)return;ctx.beginPath();ctx.arc(q[0],q[1],i===active?7:4,0,Math.PI*2);ctx.strokeStyle='#000';ctx.lineWidth=4;ctx.stroke();ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.stroke();});var p=ps[active]||ps[0];rgb=hsv(p.h,p.s,p.v);var pal=document.getElementById('palette');pal.innerHTML='';ps.forEach(function(p,i){var btn=document.createElement('button');btn.style.background=hexOf(hsv(p.h,p.s,p.v));btn.title=btn.style.background;btn.setAttribute('aria-label','Couleur '+(i+1));btn.className=i===active?'active':'';btn.onclick=function(){active=i;render();apply();};pal.appendChild(btn);});var str='#'+rgb.map(function(n){return ('0'+n.toString(16)).slice(-2);}).join('').toUpperCase();satEl.value=Math.round(s*100);vEl.value=Math.round(v*100);function css(a){return 'rgb('+a.join(',')+')';}satEl.style.background='linear-gradient(to right,'+css(hsv(h,0,v))+','+css(hsv(h,1,v))+')';vEl.style.background='linear-gradient(to right,#000,'+css(hsv(h,s,1))+')';hex.value=str;document.getElementById('preview').style.background=str;document.getElementById('rgb').textContent='R '+rgb[0]+'   V '+rgb[1]+'   B '+rgb[2];}
function apply(){if(!window.__adobe_cep__){showError('Aperçu navigateur : Illustrator non connecté.');return;}if(busy){pending=true;return;}busy=true;var t=target;var chosen='#'+rgb.map(function(n){return ('0'+n.toString(16)).slice(-2);}).join('');window.__adobe_cep__.evalScript('CW_apply('+rgb.join(',')+',"'+t+'")',function(result){busy=false;showError(!result||/^(Erreur|Ouvrir|Synchronisation indisponible|EvalScript error)/i.test(result)?(result||'Réponse Illustrator absente.'):'');if(pending){pending=false;apply();}});}
function pick(e){var b=canvas.getBoundingClientRect(),x=(e.clientX-b.left)*300/b.width-150,y=(e.clientY-b.top)*300/b.height-150;h=(Math.atan2(y,x)*180/Math.PI+720-offsets()[dragIndex])%360;var factor=rule==='mono'?1-dragIndex*.2:1;s=Math.min(1,Math.sqrt(x*x+y*y)/145/factor);render();}
function live(){apply();}
canvas.addEventListener('mousedown',function(e){if(e.button!==0)return;var b=canvas.getBoundingClientRect(),x=(e.clientX-b.left)*300/b.width,y=(e.clientY-b.top)*300/b.height,best=15;dragIndex=baseIndex();colors().forEach(function(p,i){if(rule==='shade'&&i!==active)return;var q=point(p),d=Math.sqrt(Math.pow(x-q[0],2)+Math.pow(y-q[1],2));if(d<best){best=d;dragIndex=i;}});active=dragIndex;drag=true;pick(e);e.preventDefault();});
window.addEventListener('mousemove',function(e){if(drag)pick(e);});
window.addEventListener('mouseup',function(e){if(drag){pick(e);drag=false;live();}});
window.addEventListener('blur',function(){drag=false;});

satEl.oninput=function(){s=Number(satEl.value)/100;render();};satEl.onchange=live;
vEl.oninput=function(){v=Number(vEl.value)/100;render();};vEl.onchange=live;
hex.onchange=function(){var m=/^#?([0-9a-f]{6})$/i.exec(hex.value);if(!m){showError('Code HEX invalide');render();return;}active=baseIndex();var n=parseInt(m[1],16),r=(n>>16)/255,g=((n>>8)&255)/255,b=(n&255)/255,max=Math.max(r,g,b),min=Math.min(r,g,b),d=max-min;v=max;s=max?d/max:0;if(d){h=(60*(max===r?((g-b)/d+6)%6:max===g?(b-r)/d+2:(r-g)/d+4))%360;}vEl.value=v*100;render();live();};
// Preserve the controls when CEP restores a smaller panel than the manifest requests.
function fitWheel(){
 var root=document.documentElement;
 var height=root.clientHeight||window.innerHeight;
 var width=Math.max(1,root.clientWidth-16);
 var fixed=document.body.getBoundingClientRect().height-canvas.getBoundingClientRect().height;
 var size=Math.floor(Math.min(260,width,Math.max(145,Math.min(height*.39,height-fixed-3))));
 canvas.style.width=size+'px';
 canvas.style.height='auto';
}
window.addEventListener('resize',fitWheel);
function showError(message){status.textContent=message;status.style.display=message?'block':'none';fitWheel();}
document.getElementById('rule').onchange=function(){rule=this.value;active=baseIndex();if(angleByRule[rule]!==undefined){angle=angleByRule[rule];document.getElementById('angle').value=angle;document.getElementById('angleText').textContent=angle+'°';}document.getElementById('angleRow').style.display=/^(analog|split|tetra)$/.test(rule)?'block':'none';render();fitWheel();};
document.getElementById('angle').oninput=function(){angle=Number(this.value);angleByRule[rule]=angle;document.getElementById('angleText').textContent=angle+'°';render();};
document.getElementById('save').onclick=function(){if(!window.__adobe_cep__)return;var data=colors().map(function(p){return hsv(p.h,p.s,p.v).join(',');}).join(';');window.__adobe_cep__.evalScript('CW_savePalette("'+data+'","'+rule+'")',function(r){status.textContent=r;status.style.display='block';fitWheel();});};
document.getElementById('copy').onclick=function(){var t=document.createElement('textarea');t.value=colors().map(function(p){return hexOf(hsv(p.h,p.s,p.v));}).join(', ');document.body.appendChild(t);t.select();var ok=false;try{ok=document.execCommand('copy');}catch(e){}document.body.removeChild(t);showError(ok?'Palette copiée.':'Copie indisponible.');};
document.getElementById('reference').onclick=function(){if(!window.__adobe_cep__)return;window.__adobe_cep__.evalScript('CW_reference()',function(r){if(/^#[0-9A-F]{6}$/i.test(r)){hex.value=r;var oldApply=apply;apply=function(){};try{hex.onchange();}finally{apply=oldApply;}}else showError(r);});};
render();
fitWheel();
})();