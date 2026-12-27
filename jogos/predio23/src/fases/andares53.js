// Andares novos, câmera e o aviso do andar secreto.
let linhas53=3
const novos53=n=>n>16?2:n>8?1:0
const andar53=()=>special?.type==='andar'
function niveis53(n,k,opt){
 return 3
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
// SAL-INICIO · posições iniciais e metas calculadas por tools/metas.js. O final "b" é a parte 2
const sais53={"4-1":1,"4-1b":3,"4-2":4,"4-2b":10,"5-1":1,"5-1b":1,"5-2":2,"5-2b":1,"6-1":1,"6-1b":2,"6-2":1,"6-2b":1,"7-1":1,"7-1b":1,"7-2":1,"7-2b":3,"8-1":1,"8-1b":1,"8-2":1,"8-2b":1,"9-0":2,"9-0b":8,"9-1":1,"9-1b":3,"9-2":1,"9-2b":1,"A9-1":3,"A9-1b":2,"10-0":1,"10-0b":7,"10-1":1,"10-1b":1,"10-2":1,"10-2b":1,"A10-1":2,"A10-1b":4,"11-0":1,"11-0b":4,"11-1":2,"11-1b":1,"11-2":2,"11-2b":4,"A11-1":1,"A11-1b":126,"12-0":1,"12-0b":1,"12-1":1,"12-1b":2,"12-2":1,"12-2b":7,"A12-1":2,"A12-1b":2,"13-0":1,"13-0b":7,"13-1":1,"13-1b":1,"13-2":1,"13-2b":1,"A13-1":1,"A13-1b":1,"14-0":2,"14-0b":8,"14-1":2,"14-1b":3,"14-2":3,"14-2b":3,"A14-1":5,"A14-1b":14,"15-0":5,"15-0b":2,"15-1":4,"15-1b":2,"15-2":1,"15-2b":1,"A15-1":1,"A15-1b":1,"16-0":4,"16-0b":2,"16-1":1,"16-1b":2,"16-2":2,"16-2b":4,"A16-1":1,"A16-1b":3,"17-0":1,"17-0b":1,"17-1":1,"17-1b":2,"17-2":4,"17-2b":4,"A17-1":7,"A17-1b":8,"A17-2":1,"A17-2b":1,"18-0":2,"18-0b":1,"18-1":1,"18-1b":2,"18-2":1,"18-2b":2,"A18-1":1,"A18-1b":1,"A18-2":6,"A18-2b":5,"19-0":2,"19-0b":4,"19-1":1,"19-1b":3,"19-2":1,"19-2b":2,"A19-1":1,"A19-1b":3,"A19-2":1,"A19-2b":6,"20-0":1,"20-0b":5,"20-1":1,"20-1b":7,"20-2":1,"20-2b":1,"A20-1":4,"A20-1b":7,"A20-2":1,"A20-2b":3,"21-0":8,"21-0b":3,"21-1":2,"21-1b":6,"21-2":4,"21-2b":4,"A21-1":3,"A21-1b":1,"A21-2":2,"A21-2b":122,"22-0":4,"22-0b":2,"22-1":1,"22-1b":3,"22-2":3,"22-2b":14,"A22-1":3,"A22-1b":2,"A22-2":7,"A22-2b":1,"23-0":2,"23-0b":3,"23-1":2,"23-1b":1,"23-2":1,"23-2b":2,"A23-1":1,"A23-1b":13,"A23-2":1,"A23-2b":1}
const metas53={"4-1":13,"4-2":10,"5-1":17,"5-2":10,"6-1":12,"6-2":12,"7-1":13,"7-2":10,"8-1":13,"8-2":12,"9-0":10,"9-1":15,"9-2":10,"A9-1":14,"10-0":11,"10-1":13,"10-2":13,"A10-1":9,"11-0":13,"11-1":15,"11-2":12,"A11-1":13,"12-0":11,"12-1":12,"12-2":11,"A12-1":10,"13-0":10,"13-1":13,"13-2":12,"A13-1":12,"14-0":10,"14-1":12,"14-2":10,"A14-1":10,"15-0":11,"15-1":12,"15-2":12,"A15-1":10,"16-0":10,"16-1":12,"16-2":9,"A16-1":11,"17-0":10,"17-1":12,"17-2":10,"A17-1":10,"A17-2":13,"18-0":12,"18-1":12,"18-2":11,"A18-1":11,"A18-2":13,"19-0":10,"19-1":16,"19-2":11,"A19-1":12,"A19-2":11,"20-0":12,"20-1":12,"20-2":11,"A20-1":9,"A20-2":15,"21-0":12,"21-1":16,"21-2":9,"A21-1":10,"A21-2":21,"22-0":11,"22-1":13,"22-2":9,"A22-1":10,"A22-2":13,"23-0":14,"23-1":15,"23-2":15,"A23-1":11,"A23-2":13}
// SAL-FIM
const sal53=(n,k,opt)=>opt&&opt.type!=='andar'?0:sais53[(opt?'A'+n+'-'+opt.x:n+'-'+k)+(parte55===2?'b':'')]||0
log.andares??={}
const codigoBase53=()=>andar53()?'A'+level+'-'+special.x:special?'E'+runId+JSON.stringify(special):runId
const codigo53=()=>parte55===2?codigoBase53()+'b':codigoBase53()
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
const nome53=()=>andar53()?(special.x>1?'Controle':'Segurança')+meio55():floorName(sector)+meio55()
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
 caixa.insertAdjacentHTML('beforeend','<p class="segredo53">'+(achou?'<b>Andar secreto liberado.</b> '+(sector===1?'Toque em Explorar 2S.':'Ele está no mapa, neste prédio.'):'<b>Um andar secreto ficou para trás.</b> '+(sector===1?'Depois de decifrar, volte à sala por onde você entrou.':'Procure de novo no '+floorAt(level,1)+' andar deste prédio.'))+'</p>')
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
