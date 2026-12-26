let beat=0
function note(f,d,amp=.035,end=f){
 if(!audio)return
 let o=audio.createOscillator(),a=audio.createGain(),t=audio.currentTime
 o.type='triangle';o.frequency.value=f;o.frequency.exponentialRampToValueAtTime(end,t+d)
 a.gain.value=amp;a.gain.exponentialRampToValueAtTime(.0001,t+d)
 o.connect(a).connect(audio.destination);o.start();o.stop(t+d)
}
setInterval(()=>{
 if(document.hidden||!music||!audio||musicas45())return
 if(mode==='modal'){if(panel.querySelector('.film,.scene,.workshop,.bench')&&beat++%3===0)note([164,220,329,247,196,293][Math.floor(beat/3)%6],1.3,.027);return}
 if(mode==='play'&&!power&&time>=kit30.alarm){if(beat++%6===0)note(196,.25,.015);return}
 let alert=mode==='play'&&(guards.includes(p)||time<kit30.alarm),line=duel&&mode==='play'?[82,123,87,110,82,164,73,146]:alert?[55,110,58,110]:mode==='menu'?[110,165,220,330,98,147,196,294]:[73,146,220,293,65,130,196,261]
 if(alert||beat%2==0)note(line[(alert?beat:beat/2)%line.length],alert?.26:1.15)
 if(beat%8==0)note(line[0]/2,2,.07)
 beat++
},175)
