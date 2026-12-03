t=T=0;B=255;w=300// #p5js
draw=_=>{t||createCanvas(W=2*w,W)+noStroke();t&3?0:background(0,t?8:B)
for(m=15;x=.5+.4*sin(T/500),y=.5+.4*cos(T/600),a=1.5-.4*sin(T++/900),m--;)
for(k=~~(x*99);[x,y]=[a*x/(1+y*y)-y/(1+x*x),x],k--;)
rect(w+x*99,w-y*99,2);fill(a*170,x*B,y*B,99);t++}
