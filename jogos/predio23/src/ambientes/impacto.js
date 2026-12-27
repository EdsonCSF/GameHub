// Partículas e reação do prédio. Só visual: não altera regras, tempo nem saves.
let part34=[],texto34=[],anel34=[],tranco34=null,antes34=null,rel34=0
const agora34=()=>performance.now()/1000
function solta34(x,y,n,cores,o={}){
 if(quiet)return
 for(let i=0;i<n;i++){const a=o.a??Math.random()*7,s=(o.v||120)*(.35+Math.random()*.8)
  part34.push({x:x+(Math.random()-.5)*(o.w||4),y:y+(Math.random()-.5)*(o.h||4),vx:Math.cos(a+(o.a!=null?(Math.random()-.5)*(o.arco||1):0))*s,vy:Math.sin(a+(o.a!=null?(Math.random()-.5)*(o.arco||1):0))*s-(o.sobe||0),g:o.g??260,t:0,d:(o.d||.6)*(.6+Math.random()*.7),c:cores[i%cores.length],s:o.s||3,p:o.po})}
 if(part34.length>260)part34.splice(0,part34.length-260)
}
function aviso34(x,y,s,c){texto34.push({x,y,s,c,t:0})}
const salaXY34=id=>{const i=board.indexOf(id);return i<0?null:railXY(i)}
const nicoXY34=()=>{const [X,Y]=salaXY34(p)||[0,0];return [X+x,Y+125-j]}
function trava34(a){
 const X=a.x+a.dx,Y=a.y+a.dy,forca=a.heavy?1.6:1
 tranco34={t:agora34(),b:a.b,f:forca,dx:Math.sign(a.dx),dy:Math.sign(a.dy)}
 solta34(X+120,Y+131,a.heavy?34:22,['#93a7c4','#5d6f91','#c7d5e8'],{w:236,v:46,g:-14,d:1,s:5,po:1})
 solta34(X+120,Y+3,16,['#8597b6','#4e5f80'],{w:220,v:18,g:330,d:.8,s:2.5})
}
function desloca34(i){
 if(!tranco34||quiet)return [0,0]
 const e=agora34()-tranco34.t;if(e>.5)return [0,0]
 const [X,Y]=railXY(i),[U,V]=railXY(tranco34.b),d=Math.hypot((X-U)/240,(Y-V)/136)
 const w=e-d*.045;if(w<0)return [0,0]
 const k=Math.sin(w*46)*Math.exp(-w*11)*4.6*tranco34.f/(1+d*.7)
 return [tranco34.dx*k,tranco34.dy*k]
}
function luz34(i,X,Y){
 if(!tranco34||quiet||i!==tranco34.b||slide)return
 const e=agora34()-tranco34.t
 if(e<.75&&Math.sin(e*58)>.25)rect(X,Y,240,125,'rgba(2,6,22,'+.5*(1-e/.75)+')')
}
function desenha34(){
 const n=agora34(),dt=Math.min(.05,n-rel34);rel34=n
 g.save()
 for(const q of part34){q.t+=dt;q.vy+=q.g*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;const f=q.t/q.d;if(f>=1)continue
  g.globalAlpha=(1-f)*(q.p?.38:1);const s=q.p?q.s*(1+f*3):q.s;rect(q.x-s/2,q.y-s/2,s,s,q.c)}
 part34=part34.filter(q=>q.t<q.d)
 for(const a of anel34){a.t+=dt;const f=a.t/.55;if(f<1){g.globalAlpha=1-f;g.beginPath();g.arc(a.x,a.y,8+f*58,0,7);g.strokeStyle=a.c;g.lineWidth=5*(1-f)+1;g.stroke()}}
 anel34=anel34.filter(a=>a.t<.55)
 for(const a of texto34){a.t+=dt;const f=a.t/1.25;if(f<1){g.globalAlpha=Math.min(1,(1-f)*2.4);const y=a.y-30*(1-(1-f)**3),s=17*(1+.35*Math.max(0,1-f*7));txt(a.s,a.x+1.5,y+1.5,s,'#02081a');txt(a.s,a.x,y,s,a.c)}}
 texto34=texto34.filter(a=>a.t<1.25)
 g.restore()
}
const passoOriginal34=step
step=function(dt){
 const travando=slide&&!slide.locked?slide:null
 passoOriginal34(dt)
 if(travando?.locked)trava34(travando)
 if(!board||!['play','edit'].includes(mode)){antes34=null;return}
 const pronto=canLeave(),e={n:chips.length,used,decoded,rescued,pronto,j,run:codigo53(),fase:phase}
 const a=antes34;antes34=e
 if(!a||a.run!==e.run)return
 const [X,Y]=nicoXY34()
 const festa=(s,c)=>{solta34(X,Y-40,26,[c,'#ffffff'],{v:170,d:.7});if(!quiet)anel34.push({x:X,y:Y-40,c,t:0});aviso34(X,Y-72,s,c)}
 if(e.n<a.n)festa('CARTÃO '+(required-e.n)+'/'+required,[gold,'#41baff','#ff7163'][sector])
 else if(e.decoded&&!a.decoded)festa('ARQUIVO ABERTO',cyan)
 else if(e.rescued&&!a.rescued)festa('RESGATADO!','#7dffb0')
 else if(e.fase>a.fase)festa('SISTEMA '+e.fase,'#7dffb0')
 if(e.pronto&&!a.pronto){const q=salaXY34(board[lift]);if(q){solta34(q[0]+120,q[1]+70,34,[cyan,'#ffffff'],{v:190,d:.9});if(!quiet)anel34.push({x:q[0]+120,y:q[1]+70,c:cyan,t:0});aviso34(q[0]+120,q[1]+20,'LIBERADO',cyan)}}
 if(a.j>4&&!e.j)solta34(X,Y,11,['#a9b9d2','#6f82a4'],{w:26,v:52,g:-20,d:.45,s:4,po:1})
 rastro35(dt)
}
// Estrelas entram uma por vez na vitória.
function estrelas34(n){
 for(let i=0;i<n;i++)setTimeout(()=>beep([520,660,880][i],.22),quiet?0:180+i*260)
 return '<strong class="stars stars34">'+[0,1,2].map(i=>'<span class="'+(i<n?'on34':'off34')+'" style="--d:'+(.18+i*.26)+'s"><b></b>'+(i<n?[0,1,2,3,4,5,6,7].map(k=>'<i style="--a:'+k*45+'deg"></i>').join(''):'')+'</span>').join('')+'</strong>'
}
