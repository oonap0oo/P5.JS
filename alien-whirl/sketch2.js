t=T=0;B=255;s=99//Alien Whirl2 #p5js
draw=_=>{t||createCanvas(W=2*B,W)+noStroke()
t&1?0:background(0,t?16:B)
for(m=s;m--;){x=(T++%s)/s;y=sin(q=T/7e3);a=cos(q/PI)
fill(B*x,B*abs(y),B*abs(a))
for(k=40;[x,y]=[sin(a*x-x**17-.9*y),x],k--;)
rect(B+x*B,B-y*B,2)}t++}
