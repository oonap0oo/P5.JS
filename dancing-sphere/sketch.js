f=0;B=255;R=230;r=.7*R;N=45// #p5js
draw=_=>{f++||createCanvas(W=2*B,W)+noStroke();background(0)
for(m=0,t=0;D=sin(2*m/N+f/50),t<=PI;m++,t+=PI/N)for(k=0,d=D-PI;d<D+PI;k++,d+=TAU/N)
{fill(c=(k&3)*B,(m&4)*B,B-c)
circle(B+R*(s=sin(t))*cos(d),B+r*(y=s*sin(d))+r*(z=cos(t)),4+2*y-z)}}
