const portraits={Nico:[55,5,165],Lia:[948,100,168],Dante:[1180,100,166],Helena:[1420,100,156],Otávio:[712,393,168],PIP:[1010,434,184],'ÍRIS':[1340,425,178]}
function portrait(who){
 let [a,b,w]=portraits[who]||portraits.PIP
 if(who==='Nico'){a=720;b=100}
 const id={Nico:'nico_idle',Lia:'lia_signal',Dante:'dante_listen',Helena:'helena_idle','Otávio':'otavio_idle',PIP:'pip','ÍRIS':'iris'}[who]||'pip'
 return badge31(id)+'<i class="face" style="background-size:'+1672/w*100+'% auto;background-position:'+a/(1672-w)*100+'% '+b/(941-w)*100+'%"></i>'
}
function cut(title,who,line,art,fn,label='Continuar'){
 let boss=art>=4,idx=boss?art-4:art,columns=boss?3:2
 let X=(idx%columns)*(boss?552:826)+22,Y=(idx>=columns?(boss?596:578):240)
 let W=boss?516:788,H=boss?263:235
 modal(title,'<div class="film" style="aspect-ratio:'+W+'/'+H+'"><div style="background-image:url(assets/cenas/'+(boss?'confrontos':'Nico')+'.webp);background-size:'+1672/W*100+'% auto;background-position:'+X/(1672-W)*100+'% '+Y/(941-H)*100+'%"></div></div><div class="speech">'+portrait(who)+'<b>'+who+'</b> · '+line+'</div>',[[label,fn],['Menu',menu]])
}
function intro(){
 cut('NOVA AURORA • 02h13','Lia','Nico, ainda estou aqui. Não confie nos elevadores.',0,()=>cut('RECEPÇÃO • 02h19','Nico','O M-23 da Lia. Se eu mover o escritório comigo dentro, consigo descer.',1,()=>start(1)))
}
