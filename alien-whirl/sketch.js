t=T=0;B=255;w=300;s=60// #p5js
draw=_=>{t||createCanvas(W=2*w,W)+noStroke()
t&1?0:background(0,t?16:B)
for(m=99;m--;){x=y=(T++%s)/s;a=sin(q=T/2e4);b=cos(q*PI)
fill(c=B*x,B*abs(a),B-c)
for(k=~~(x*60);[x,y]=[sin(a*x-b*x**3-.9*y),x],k--;)
rect(w+x*w,w-y*w,2)}t++}
