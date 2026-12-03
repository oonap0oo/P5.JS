t=T=0;B=255;w=300//Pulsating Orbits #p5js
draw=_=>{t||createCanvas(W=2*w,W)+noStroke()
t&1?0:background(0,t?16:B)
for(m=99;m--;){x=y=.5+.5*sin(q=T++/5e3);a=sin(q/TAU)
fill(c=B*x,B*abs(a),B-c)
for(k=~~(x*99);[x,y]=[sin(a*x-.95*y),x],k--;)
rect(w+x*w,w-y*w,2)}t++}
