t=0;B=255// #p5js
setup=_=>{createCanvas(W=2*B,W);noStroke()
for(y=W;y--;){fill(0,0,u=190-B*y/W);rect(0,y,W,1);fill(B,u);rect(random(W),y,2)}}
draw=_=>{k=0;P=t++>>5;for(a=55;fill(c=((P^k++)&3)*B,(c&1)*B,B-c),a>0;a-=12/(4+a))
circle(B+(r=a*3)*cos(a),30+8*a+.2*r*(q=sin(a)),9+4*q)}