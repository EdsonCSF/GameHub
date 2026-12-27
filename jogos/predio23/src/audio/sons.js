// Sons gravados e músicas. Se um arquivo falhar, o jogo volta ao som gerado por código.
const listaSons45='alerta antena aparelho capturado cartao chuva compra elevador-livre elevador-negado elevador-porta elevador-viagem estrela item leitor m23-abrir m23-agarrar m23-bater-pesado m23-bater m23-correr passo resgate vitoria botao pulo arrancada armario-entrar armario-sair isca emp equipamento deslocamento colapso interferencia marca-removida marca-confirmada tempo-esgotado fase-chefe'.split(' ')
// Equilíbrio de volume de cada gravação, para nenhuma sobressair. Suba o número de audio45 ao trocar arquivos.
const audio45='?a=3',ajuste45={alerta:2.1,antena:.65,aparelho:1.1,capturado:1.2,cartao:1.1,chuva:.5,'elevador-livre':.85,'elevador-negado':1.45,'elevador-porta':.62,'elevador-viagem':.7,estrela:1.1,item:1.7,leitor:1.5,'m23-abrir':1.61,'m23-agarrar':.65,'m23-bater-pesado':.6,'m23-bater':.5,'m23-correr':1.4,passo:1.6,resgate:.82,vitoria:.85}
const sons45={};const ogg46=!!new Audio().canPlayType('audio/ogg; codecs="vorbis"')
let pediu45=false,fala45=0
function carrega45(){
 if(pediu45||!audio)return;pediu45=true
 for(const n of listaSons45)fetch('assets/sons/'+n+(n==='chuva'&&ogg46?'.ogg':'.mp3')+audio45).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>new Promise((ok,no)=>{const q=audio.decodeAudioData(b,ok,no);q?.catch?.(no)})).then(b=>sons45[n]=b).catch(()=>{})
}
function som45(n,vol=.7,rate=1,loop=false){
 if(!sound||!audio||!sons45[n])return null
 const s=audio.createBufferSource(),v=audio.createGain();s.buffer=sons45[n];s.playbackRate.value=rate;s.loop=loop;v.gain.value=vol*(ajuste45[n]||1)
 s.connect(v).connect(audio.destination);s.start();s.ganho=v;return s
}
// Frequência|duração do aviso antigo → gravação equivalente.
const troca45={'840|0.23':['cartao',.7],'850|0.1':['item',.7],'480|0.1':['leitor',.7],'700|0.1':['leitor',.6],'970|0.2':['aparelho',.7],'440|0.1':['aparelho',.6],'310|0.4':['aparelho',.7],'112|0.35':['alerta',.8],'74|0.45':['capturado',.8],'72|0.4':['capturado',.8],'960|0.1':['resgate',.7],'960|0.4':['vitoria',.75],'650|0.1':['m23-abrir',.6],'620|0.12':['compra',.75],'930|0.25':null,'1180|0.35':['elevador-livre',.7],'880|0.5':['elevador-porta',.6],'520|0.22':['estrela',.7,1],'660|0.22':['estrela',.7,1.12],'880|0.22':['estrela',.75,1.26],'110|0.2':['elevador-negado',.4],'1100|0.1':['resgate',.6],
'450|0.1':['botao',1.2],'540|0.1':['pulo',.9],'290|0.1':['arrancada',1.3],'190|0.1':['armario-entrar',1.3],'370|0.1':['armario-sair',1.4],'1220|0.24':['isca',1.3],'155|0.5':null,'710|0.15':['equipamento',1.2],'124|0.1':['deslocamento',1.2],'63|0.4':['colapso',1.9],'90|0.1':['interferencia',1.1],'210|0.1':['marca-removida',1.3],'800|0.1':['marca-confirmada',1.2],'110|0.1':['tempo-esgotado',1.3]}
for(let i=1;i<9;i++)troca45[650+i*100+'|0.11']=['fase-chefe',1.6,1+(i-1)*.06]
const beepBase45=beep
beep=function(f=450,d=.1){
 const k=f+'|'+d
 const q=troca45[k]
 if(sound&&(q?sons45[q[0]]:q===null&&sons45.compra&&sons45.emp)){if(q)som45(...q);return}
 beepBase45(f,d)
}
const noteBase45=note
note=function(f,d,amp,end){if(d===.08&&end===41&&sons45.passo){som45('passo',.32,f>100?1.08:.94);return}if(f===74&&end===27&&sons45['m23-bater'])return;noteBase45(f,d,amp,end)}
// ---------- Músicas ----------
const faixas45={};let atual45=null
const musicas45=()=>{const q=atual45&&faixas45[atual45];return !!q&&!q.falhou}
function faixa45(n){
 if(faixas45[n])return faixas45[n]
 const a=new Audio('assets/musicas/'+n+(n==='inicio'&&ogg46?'.ogg':'.mp3')+audio45);a.loop=true;a.preload='auto';a.volume=0;a.onerror=()=>{a.falhou=true}
 return faixas45[n]=a
}
const volume45={inicio:.5,central:.6,infiltracao:.75,alerta:.8,chefe:.58,final:.68}
let final45=false
function escolhe45(){
 if(final45&&mode==='modal')return 'final'
 if(mode==='menu')return 'inicio'
 if(mode==='mapa'||mode==='cast')return 'central'
 const fase=emFase37||mode==='trip'
 if(!fase)return 'central'
 if(mode==='trip')return 'infiltracao'
 if(duel)return 'chefe'
 return kit30&&(time<kit30.alarm||guards.some(id=>patrol[id]?.heat>.5))?'alerta':'infiltracao'
}
let chuvaSom45=null,mudou45=0
setInterval(()=>{
 if(!audio)return
 carrega45()
 const parado=document.hidden||!music,quer=escolhe45(),agora=performance.now()
 if(mode!=='modal')final45=false
 // a música de alerta segura alguns segundos para não ficar trocando
 if(!parado&&quer!==atual45&&(atual45!=='alerta'||quer!=='infiltracao'||agora-mudou45>5000)){
  const antes=faixas45[atual45],a=faixa45(quer)
  if((quer==='alerta'||quer==='infiltracao')&&antes&&(atual45==='alerta'||atual45==='infiltracao')&&a.duration)a.currentTime=antes.currentTime%a.duration
  atual45=quer;mudou45=agora
 }
 for(const [n,a] of Object.entries(faixas45)){
  if(a.falhou)continue
  const alvo=parado||n!==atual45?0:volume45[n]*(mode==='modal'&&emFase37?.55:1)
  if(alvo&&a.paused)a.play().catch(()=>{})
  a.volume=Math.max(0,Math.min(1,a.volume+Math.max(-.1,Math.min(.08,alvo-a.volume))))
  if(!alvo&&a.volume<.02&&!a.paused)a.pause()
 }
 const molhado=!document.hidden&&sound&&(mode==='menu'||mode==='mapa'||mode==='trip'&&toStreet())
 if(molhado&&!chuvaSom45)chuvaSom45=som45('chuva',.16,1,true)
 else if(!molhado&&chuvaSom45){chuvaSom45.stop();chuvaSom45=null}
},120)
document.addEventListener('visibilitychange',()=>{if(document.hidden)for(const a of Object.values(faixas45))a.pause()})
const fimBase45=ending
ending=function(){final45=true;fimBase45()}
// ---------- M-23 ----------
const motorBase45=motor31
motor31=function(a){
 if(!sound||!sons45['m23-correr'])return motorBase45(a)
 stopMotor31();if(a.t<.15)som45('m23-agarrar',.8)
 // o motor acompanha a sala e some quando ela trava, em qualquer duração
 const resta=(.8-a.t)*a.duration;if(resta<.06)return
 const s=som45('m23-correr',.62,a.heavy?.88:1);if(!s)return
 const fim=audio.currentTime+resta,vol=s.ganho.gain;vol.setValueAtTime(vol.value,Math.max(audio.currentTime,fim-.12));vol.linearRampToValueAtTime(0,fim);s.stop(fim+.02)
 motorSource31=s;s.onended=()=>{if(motorSource31===s)motorSource31=null}
}
const ruidoBase45=ruido35
ruido35=function(...q){if(sons45['m23-bater'])return;ruidoBase45(...q)}
