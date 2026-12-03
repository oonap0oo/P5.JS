t=0;w=300// #p5js
draw=_=>{t++||createCanvas(W=2*w,W)+pixelDensity(1)
loadPixels();p=pixels
for(x=W;q=1+.1*sin(x+t/16),X=W+x**3,x--;)
for(y=W;y--;){
p[k=4*(y*W+x)]=p[k+1]=(X-q*abs(y-w)-t/6)%255
p[k+3]=255}
updatePixels()}
