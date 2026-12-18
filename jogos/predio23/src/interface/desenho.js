function rect(x,y,w,h,color,stroke){g.fillStyle=color;g.fillRect(x,y,w,h);if(stroke){g.strokeStyle=stroke;g.lineWidth=2;g.strokeRect(x,y,w,h)}}
function txt(t,x,y,s=18,col='white',align='center'){g.fillStyle=col;g.font='900 '+s+'px monospace';g.textAlign=align;g.textBaseline='middle';g.fillText(t,x,y)}
const cyan='#43fff9',gold='#ffda55'
function btn(t,X,Y,w,h,fn,lit=false){if(large&&Y==463){Y-=12;h+=12}rect(X,Y,w,h,lit?'#075263':'#07152df5',lit?cyan:'#547699');txt(t,X+w/2,Y+h/2,Math.min(21,w/(t.length+.8)*1.55),lit?cyan:'white');zones.push([X,Y,w,h,fn])}
