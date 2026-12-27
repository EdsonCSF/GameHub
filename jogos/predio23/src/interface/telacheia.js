// Tela cheia: pergunta ao abrir, porque o navegador só trava a rotação dentro dela.
let querCheia=false
const podeCheia=()=>!!(navigator.maxTouchPoints&&matchMedia('(pointer:coarse)').matches&&document.fullscreenEnabled)
async function cheia50(liga){
 querCheia=liga
 if(liga)await full();else if(document.fullscreenElement)try{await document.exitFullscreen()}catch{}
 return !!document.fullscreenElement
}
function pergunta50(){
 if(!podeCheia()||document.fullscreenElement)return
 modal('Jogar em tela cheia?','O jogo fica maior e a tela não gira quando você vira o celular.',[
  ['Sim, tela cheia',async()=>{if(await cheia50(true))menu();else aviso50('O navegador não liberou a tela cheia agora.')}],
  ['Agora não',()=>{querCheia=false;aviso50('Sem tela cheia, a tela pode girar com o celular.')}]
 ])
 panel.firstChild.classList.add('cheia50')
}
function aviso50(t){
 modal('Dá para ligar depois',t+'<br>Toque em <b>Ajustes</b> e depois em <b>Tela cheia</b>.',[['Entendi',menu]])
 panel.firstChild.classList.add('cheia50')
}
// Se ela cair no meio do jogo (gesto de voltar, troca de aplicativo), o próximo toque religa.
addEventListener('pointerup',e=>{if(querCheia&&!document.fullscreenElement&&!e.target.closest?.('#panel button'))full()},true)
