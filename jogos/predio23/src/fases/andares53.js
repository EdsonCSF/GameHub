// Prédios mais altos: 4 ou 5 linhas de salas por fase, andares novos e o aviso do andar secreto.
let linhas53=3
const novos53=n=>n>16?2:n>8?1:0
const andar53=()=>special?.type==='andar'
function niveis53(n,k,opt){
 if(opt)return opt.type==='andar'?n>16?5:4:3
 return n>8||n>3&&k?4:3
}
// ---------- Câmera ----------
const todo53=()=>3/linhas53,zoom53=()=>zoom===1?todo53():zoom
function olho53(z){
 const i=board.indexOf(p),n=(i>>2)*136+80,H=136*linhas53*z,L=960*z
 return [L<960?(960-L)/2:Math.min(0,Math.max(960-L,480-(i%4*240+x)*z)),H<=409?(408-H)/2:Math.min(0,Math.max(408-H,204-n*z))]
}
// Tela (960 × 530) para o mundo das salas.
function mundo53(X,Y){const z=mode==='edit'?todo53():zoom53(),[a,b]=olho53(z);return [(X-a)/z,46+((Y-46)*408/381-b)/z]}
// ---------- Andares novos ----------
const planos53={9:['VL'],10:['WV'],11:['MV'],12:['RVA'],13:['YV'],14:['KV'],15:['FV'],16:['HV'],17:['GV','PG'],18:['PV','HVK'],19:['DV','TV'],20:['SV','WRV'],21:['FV','LVM'],22:['YV','RWV'],23:['LV','RV']}
// SAL-INICIO · posições iniciais e metas calculadas por tools/metas.js: toda fase tem solução dentro da meta
const sais53={"4-1":5,"4-2":16,"5-1":1,"5-2":1,"6-1":139,"6-2":10,"7-1":2,"7-2":2,"8-1":2,"8-2":31,"9-0":2,"9-1":2,"9-2":2,"A9-1":13,"10-0":3,"10-1":2,"10-2":1,"A10-1":4,"11-0":1,"11-1":2,"11-2":4,"A11-1":1,"12-0":2,"12-1":2,"12-2":1,"A12-1":1,"13-0":2,"13-1":1,"13-2":5,"A13-1":1,"14-0":2,"14-1":12,"14-2":12,"A14-1":2,"15-0":1,"15-1":1,"15-2":1,"A15-1":2,"16-0":4,"16-1":1,"16-2":4,"A16-1":12,"17-0":3,"17-1":2,"17-2":2,"A17-1":1,"A17-2":1,"18-0":2,"18-1":1,"18-2":2,"A18-1":1,"A18-2":1,"19-0":2,"19-1":5,"19-2":1,"A19-1":1,"A19-2":1,"20-0":1,"20-1":3,"20-2":1,"A20-1":1,"A20-2":1,"21-0":1,"21-1":2,"21-2":1,"A21-1":1,"A21-2":2,"22-0":1,"22-1":2,"22-2":1,"A22-1":2,"A22-2":1,"23-0":1,"23-1":1,"23-2":2,"A23-1":3,"A23-2":1}
const metas53={"4-1":13,"4-2":10,"5-1":11,"5-2":7,"6-1":13,"6-2":10,"7-1":13,"7-2":10,"8-1":12,"8-2":7,"9-0":10,"9-1":13,"9-2":12,"A9-1":9,"10-0":7,"10-1":13,"10-2":11,"A10-1":11,"11-0":10,"11-1":15,"11-2":12,"A11-1":13,"12-0":10,"12-1":15,"12-2":9,"A12-1":10,"13-0":9,"13-1":12,"13-2":7,"A13-1":10,"14-0":7,"14-1":15,"14-2":9,"A14-1":10,"15-0":7,"15-1":17,"15-2":12,"A15-1":10,"16-0":9,"16-1":17,"16-2":11,"A16-1":9,"17-0":7,"17-1":13,"17-2":11,"A17-1":11,"A17-2":17,"18-0":10,"18-1":12,"18-2":11,"A18-1":9,"A18-2":17,"19-0":7,"19-1":15,"19-2":11,"A19-1":10,"A19-2":15,"20-0":7,"20-1":13,"20-2":9,"A20-1":9,"A20-2":17,"21-0":10,"21-1":16,"21-2":13,"A21-1":10,"A21-2":19,"22-0":9,"22-1":12,"22-2":11,"A22-1":10,"A22-2":15,"23-0":11,"23-1":13,"23-2":12,"A23-1":13,"A23-2":15}
// SAL-FIM
const sal53=(n,k,opt)=>opt&&opt.type!=='andar'?0:sais53[opt?'A'+n+'-'+opt.x:n+'-'+k]||0
log.andares??={}
const codigo53=()=>andar53()?'A'+level+'-'+special.x:special?'E'+runId+JSON.stringify(special):runId
const iniciaAndar53=(n,x)=>start(n,x-1,{type:'andar',x,code:planos53[n][x-1],seed:9100+n*10+x})
const lista53=n=>Array.from({length:novos53(n)},(_,i)=>({k:'a'+(i+1),x:i+1,v:log.andares[n+'-'+(i+1)],ab:!!log.wins[(n-1)*3+1]&&(!i||!!log.andares[n+'-'+i]||!!log.wins[(n-1)*3+2])}))
// Quem já tinha vencido o resgate continua com ele aberto.
const livre53=n=>!!log.wins[(n-1)*3+2]||!!log.wins[(n-1)*3+1]&&lista53(n).every(a=>a.v)
const falta53=id=>id%3===2&&!log.wins[id]?lista53((id+1)/3).find(a=>!a.v)?.x||0:0
function proximoAndar53(){
 if(fighting()||sector===2&&!special)return 'next'
 if(andar53())return special.x<novos53(level)?'andar'+(special.x+1):'next'
 return (sector===1||annex())&&novos53(level)?'andar1':'next'
}
const meta53=()=>andar53()?metas53['A'+level+'-'+special.x]??12:limit(level,sector)
const nome53=()=>andar53()?special.x>1?'Controle':'Segurança':floorName(sector)
const marca53=()=>andar53()?log.andares[level+'-'+special.x]:log.wins[runId]
function venceAndar53(){
 const id=level+'-'+special.x,old=log.andares[id],stars=1+Number(silent)+Number(moves<=meta53())
 if(!old)log.parts++
 log.andares[id]={seconds:Math.min(Math.floor(time),old?.seconds??Infinity),stars:Math.max(stars,old?.stars||0),moves:Math.min(moves,old?.moves??Infinity)}
 save();beep(960,.4)
 modal(here(),badge31('nico_win')+estrelas34(stars),[['Elevador',()=>transit()],['Repetir',again],['Menu',menu]])
}
const cartoes53=n=>lista53(n).map(a=>({t:1+a.x+'º · '+(a.x>1?'Controle':'Segurança'),d:a.ab?'Meta '+(metas53['A'+n+'-'+a.x]??12)+' movimentos'+(a.v?'<br>Recorde '+a.v.moves:''):'Vença o andar anterior',topo:'<strong class="est37">'+('★'.repeat(a.v?.stars||0)+'☆'.repeat(3-(a.v?.stars||0)))+'</strong>',arte:arte37(salaDe37(n,a.k)),on:a.ab&&!a.v,fn:a.ab?()=>iniciaAndar53(n,a.x):null}))
// ---------- Andar secreto ----------
// perdido: passou pela investigação sem achar. achado: descoberto, ainda não vencido.
function segredoDe53(n){
 const i=annexId(n);if(!i)return ''
 if(log.extra['S'+i]!=null)return 'vencido'
 if(log.hidden[n])return 'achado'
 return log.wins[(n-1)*3+1]?'perdido':''
}
const perdidos53=()=>annexes.filter(n=>segredoDe53(n)==='perdido')
let achado53=-99
function achou53(){
 discovered=true;achado53=performance.now();beep(1100);feedback(60)
 if(!admin32.active()&&!special){log.hidden[level]=true;save()}
 const [X,Y]=nicoXY34();solta34(X,Y-40,40,['#e297ff','#ffffff','#8d6bff'],{v:210,d:.9});anel34.push({x:X,y:Y-40,c:'#e297ff',t:0})
}
const faixaBase53=faixa40
faixa40=function(){
 faixaBase53()
 const s=(performance.now()-achado53)/1000;if(s>4.2||mode!=='play')return
 const e=smooth31(s/.25)*(1-smooth31((s-3.8)/.4)),y=88-40*(1-e)
 g.save();g.globalAlpha=e;plate33(250,y,460,78,'#1b0f38f5','#e297ff');luz40(292,y+39,40,'#e297ff',.6);glyph('room',292,y+39,30,'#f4baff')
 txt('ANDAR SECRETO DESCOBERTO',492,y+28,20,'#f4baff');txt('Termine este andar e toque em Explorar 2S',492,y+54,14,'white');g.restore()
}
// Aviso na vitória: achou, ou ficou para trás.
function segredo53(){
 if(special||admin32.active()||sector!==1&&sector!==2)return
 const q=segredoDe53(level),caixa=panel.querySelector('.placar41');if(!q||q==='vencido'||!caixa)return
 const achou=q==='achado'
 caixa.insertAdjacentHTML('beforeend','<p class="segredo53">'+(achou?'<b>Andar secreto liberado.</b> '+(sector===1?'Toque em Explorar 2S.':'Ele está no mapa, neste prédio.'):'<b>Um andar secreto ficou para trás.</b> '+(sector===1?'Depois de decifrar, volte à sala onde você começou.':'Procure de novo no '+floorAt(level,1)+' andar deste prédio.'))+'</p>')
 if(!achou&&sector===1){const b=document.createElement('button');b.textContent='Procurar';b.onclick=()=>{beep();play(runId)};panel.querySelectorAll('button')[0]?.after(b)}
}
function cartaoSecreto53(n){
 const q=segredoDe53(n),id=(n-1)*3+1
 return {t:q==='vencido'||q==='achado'?'2S · Secreto':'???',d:q==='vencido'?'✓ Vencido':q==='achado'?'Descoberto · +3 peças':q==='perdido'?'Ficou para trás. Decifre no '+floorAt(n,1)+' e volte à sala inicial':'Há algo escondido neste prédio',ic:'room',cor:'#e297ff',dot:q==='perdido'||q==='achado',arte:arte37(salaDe37(n,1)),fn:q==='vencido'||q==='achado'?()=>startHidden(n):q==='perdido'?()=>play(id):null}
}
// Selo na fachada do mapa: "?" ficou para trás, "2S" descoberto.
function selo53(n,X,Y,w,t,mapa){
 if(!mapa)return
 const q=segredoDe53(n);if(!q)return
 const cx=X+w-4,cy=Y+8,k=q==='vencido'?1:1+.1*Math.sin(t*5)
 if(q!=='vencido')luz40(cx,cy,24,'#e297ff',.5+.3*Math.sin(t*5))
 disco40(cx,cy,11*k,q==='vencido'?'#3a2a5c':'#7a35b8','#f4baff');txt(q==='perdido'?'?':q==='achado'?'2S':'✓',cx,cy+1,q==='achado'?10:14,'white')
}
