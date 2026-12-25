export const ships='One Veloz Tanque Elite-X Equilibrada Rapish Fantasma Destruidora Guardiã Dark Neon Gold'.split(' ')
export const guns='Plasma Laser Íons Gravidade Mísseis Tesla Criogênico Partículas Antimatéria Solar Orbital Lâminas'.split(' ')
export const pilots='Lia Bento Yumi Davi Íris Atlas Sol Kael'.split(' ')
export const skills=['Dash rápido','+40 de casco','Pulso reforçado','Míssil auxiliar','Camuflagem após impacto','Reparo contínuo','+15% de dano','Drone auxiliar']
export const bosses='Leviatã Orbital|Colosso de Ferro|Espectro Rubro|Devorador|Imperatriz Glacial|Hélios|Rainha da Colmeia|Ômega-9|Singularidade|Imperador do Vazio'.split('|')
export const missions=['Patrulha','Formações','Interceptar a elite','Defender a base','Invasão','Chefe']
export const colors=['#55edff','#ff4545','#698fff','#af58ff','#ffae49','#95dfff','#c5ffff','#ffee77','#ff44ca','#ff9b39','#ffffff','#99ff33']
export const key='meleka.stellar.ascensao.v2'
export const initial=()=>({shield:0,drone:0,motor:0,stage:1,xp:0,cash:0,ship:0,gun:0,pilot:0,owned:['shield0','drone0','motor0','ship0','gun0','pilot0'],power:0})
export const level=p=>1+Math.floor(Math.sqrt(p.xp/60))
export function stats(p){
 const s=p.ship,l=level(p)-1
 return {hp:Math.round(([100,75,170,105,120,80,90,130,140,105,95,115][s]+(p.pilot===1?40:0))*(1+l*.02)),
 speed:[345,470,245,375,340,510,450,280,310,390,440,355][s]+[0,35,15,60][p.motor],
 damage:(1+l*.015)*(1+p.power*.12)*(p.pilot===6?1.15:1)*[1,1,1,1.18,1.09,1.1,1.14,1.32,1.1,1.23,1.29,1.34][s]}
}
export const gear={shield:['Bolha','Colmeia','Refletor','Prisma'],drone:['Sentinela','Médico','Coletor','Artilheiro'],motor:['Turbo','Duplo','Iônico','Fusão']}
