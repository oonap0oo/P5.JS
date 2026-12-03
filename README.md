# Javascript and P5.JS library

Exploring [P5.JS](https://p5js.org/) JavaScript library.

## View and run this code online

View the pieces of code on the [P5.JS website 'My Sketches'](https://editor.p5js.org/KMoerman/sketches)

## Running p5.js code locally in a browser

The javascript code of a sketch can also be executed locally in a browser by combining it with an HTML file such as this example:

    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="UTF-8" />
        <script src="https://cdn.jsdelivr.net/npm/p5@2.3.2/lib/p5.min.js"></script>
        <!--<script src="../lib/p5.js"></script>-->
	    <script src="sketch.js"></script>
	    <title>Title</title>
      </head>
      <body></body>
    </html>

This HTML file, saved as index.html for example, opened in a browser will execute javascript code contained in file <b>sketch.js</b> because of the line

    <script src="sketch.js"></script>

The javascript code can be enhanced with the functions from the library P5.JS because of the line

    <script src="https://cdn.jsdelivr.net/npm/p5@2.3.2/lib/p5.min.js"></script>

Note the version 2.3.2 of the library is used in this example, this can be modified. This library itself is also javascript code.

## Code Golfing and x.com profile #p5js

The later examples are specially made to fit in the 280 character limit of x.com. This is also known as 'Code Golfing' often showing the #p5js hashtag.

The x.com profile showing these pieces of code often with video showing the animation:

[https://x.com/KurtMoerman4](https://x.com/KurtMoerman4)



## Simple Swimmer

Ported from my [original QB64 version](https://github.com/oonap0oo/QB64-projects#simple-swimmer).

[View online](https://editor.p5js.org/KMoerman/full/Z5zEQsANe)

The code on Github:

* Javascript code file [sketch.js](simple-swimmer/sketch.js)

* HTML file to run javascript in browser: [index.html](simple-swimmer/index.html)

Animated GIF file created using the saveGif() function:

![simpleswimmer.gif](simple-swimmer/simpleswimmer.gif)

## Golden Dragon

One of the classic Iterated Function Systems.

Using information from [https://larryriddle.agnesscott.org/ifs/heighway/goldenDragon.htm](https://larryriddle.agnesscott.org/ifs/heighway/goldenDragon.htm)

[View online](https://editor.p5js.org/KMoerman/full/cFivNPzxW)

The code on Github:

* Javascript code file [sketch.js](golden-dragon/sketch.js)

* HTML file to run javascript in browser: [index.html](golden-dragon/index.html)

Animated GIF file created using the saveGif() function:

![golden-dragon/golden_dragon.gif](golden-dragon/golden_dragon.gif)

## Floaty

A 'creature" with long tentacles that seems to float in circles. All made from math functions

[View online](https://editor.p5js.org/KMoerman/full/Y8FpStIRm)

The code on Github:

* Javascript code file [sketch.js](floaty/sketch.js)

* HTML file to run javascript in browser: [index.html](floaty/index.html)

Animated GIF file created using the saveGif() function:

![floaty/floaty.gif](floaty/floaty.gif)

## Sin tiles

A animated image based on the iteration after choosing a random starting point x,y:

    x = x + sin(y)
    y = y + sin(x)

[View online](https://editor.p5js.org/KMoerman/full/96817Nnir)

The code on Github:

* Javascript code file [sketch.js](sin_files/sketch.js)

* HTML file to run javascript in browser: [index.html](sin_files/index.html)
  
![sin_tiles/sin_tiles_small.gif](sin_tiles/sin_tiles_small.gif)

## Bubble Universe

The algoritm is found on many places on the web.

The example used as reference, in Sinclair Basic on a PC by BigEd: 
[https://stardot.org.uk/forums/viewtopic.php?t=25833](https://stardot.org.uk/forums/viewtopic.php?t=25833)

[View online](https://editor.p5js.org/KMoerman/full/211sgJf1G)

[View on Youtube](https://youtu.be/H8qWZb4fJ7Q?si=Xz4OR4ypXZiozKgz)

The code on Github:

* Javascript code file [sketch.js](bubble-universe/sketch.js)

* HTML file to run javascript in browser: [index.html](bubble-universe/index.html)

A still from the animation:

![bubble-universe/bubble_universe.png](bubble-universe/bubble_universe.png)

## Bouncing Points

Exploring Vectors and UI sliders in P5.JS

A toy which bounces points inside a circle, influenced by gravity and friction

[View online](https://editor.p5js.org/KMoerman/full/EPs-ahIuN)

The code on Github:

* Javascript code file [sketch.js](vectors/sketch.js)

* HTML file to run javascript in browser: [index.html](vectors/index.html)

[View on Youtube](https://youtu.be/gqJfqqSY-80?si=l5E5JDLH1iAwULUt)

A still from the animation:

![vectors/bouncing_points.png](vectors/bouncing_points.png)

## Interference

Interference, a visual effect based on the general idea of two point wave sources with an interference pattern.

The point sources travel in circular paths changing their distance from each other continuously.

This idea was [first implemented using QB64](https://github.com/oonap0oo/QB64-projects#interference)

[View online](https://editor.p5js.org/KMoerman/sketches/DvfOHq_oX)

The code on Github:

* Javascript code file [sketch.js](interference/sketch.js)

* HTML file to run javascript in browser: [index.html](interference/index.html)

[View on Youtube](https://youtu.be/uzFyvvNck2o)

A still from the animation:

![interference/interference.png](interference/interference.png)

## Sum of vectors

Making figures by rotating a series of vectors and plotting the sum.

[View online](https://editor.p5js.org/KMoerman/sketches/eUn-LqfU4)

The code on Github:

* Javascript code file [sketch.js](vector-sum/sketch.js)

* HTML file to run javascript in browser: [index.html](vector-sum/index.html)

Some examples of figures:

![vector-sum/sumvectors_contact.png](vector-sum/sumvectors_contact.png)

The application in a browser:

![vector-sum/vector_sum_screenshot.png](vector-sum/vector_sum_screenshot.png)

## Non Periodic

It is based on the function

    sin(PI.x) + sin(x)

which is not periodic because the ratio of their periods is not a rational number.

This code is made to fit in a post on X.com which is limited to 280 characters.

    a=0
    dt=.03
    f=(x)=>150+70*(sin(PI*x)+sin(4.5*x))
    draw=_=>{ 
      a++||(createCanvas(W=300,W),stroke(255))
      background(0,30)
      beginShape(POINTS)
      for(t=0,tt=.0015*a+1;t<75;t+=dt,tt+=dt){
      vertex(f(tt),f(t))}
      endShape()
    }

[View online](https://editor.p5js.org/KMoerman/sketches/h_PMQP6k1)

The code on Github:

* Javascript code file [sketch.js](non-periodic/sketch4.js)

* HTML file to run javascript in browser: [index.html](non-periodic/index4.html)

A GIF made from screen recording the animation:

![non-periodic/nonperiodic.gif](non-periodic/nonperiodic2.gif)

## Non periodic with feedback

Adding some feedback by adding previous value x to the function argument

    a=0;x=0//non-periodic-with-feedback #p5js
    f=(x)=>sin(PI*x)+sin(4.5*x);m=(x)=>175+85*x
    draw=_=>{ 
      a++||(createCanvas(W=350,W),stroke(W))
      background(0,35)
      beginShape(POINTS)
      for(t=2000;t--;){
      y=f(p=t/30+x);x=f(a/500+p)
      vertex(m(x),m(y))}
      endShape()}

[View online](https://editor.p5js.org/KMoerman/sketches/IOlNecOtU)

The code on Github:

* Javascript code file [sketch.js](non-periodic/sketch6.js)

* HTML file to run javascript in browser: [index.html](non-periodic/index6.html)

A GIF made from screen recording the animation:

![non-periodic/nonperiodicfeedback.gif](non-periodic/nonperiodicfeedback.gif)

## Xor-sphere

Trying the 3D functionality in P5.JS. 

    t=0;b=255;W=382;s=8//xor-sphere #p5js
    d=_=>{T.noStroke();for(x=0;x<W;x+=s)for(y=0;y<W;y+=s){T.fill(r=((x^y)+t)&b,2*r%b,4*r%b);
    T.rect(x,y,s)}}
    draw=_=>{t++||(createCanvas(W,W,WEBGL),noStroke(),T=createGraphics(W,W))
    d();background(0);rotateY(t/200);texture(T);sphere(160)}

[View online](https://editor.p5js.org/KMoerman/sketches/NE2dpXwL2)

The code on Github:

* Javascript code file [sketch.js](xor-sphere/sketch.js)

* HTML file to run javascript in browser: [index.html](xor-sphere/index.html)

A GIF made from screen recording the animation:

![xor-sphere/xor-sphere.gif](xor-sphere/xor-sphere.gif)

## Dropping squares

Using a simple bitwise XOR function to determine a y coordinate for each x coordinate. t is a parameter which increases with each frame.

    y = x XOR t

Or in javascript notation:
   
    y = x^t

The code:

    t=0//Dropping squares #p5js
    draw=_=>{t++||createCanvas(W=784,H=512)
    for(x=0;x<W;x+=16){y=x^t;fill(c=x&255,(x&127)*2,255-c);rect(x%W,y%H,16)}}

[View online](https://editor.p5js.org/KMoerman/sketches/9pCG3DtSG)

The code on Github:

* Javascript code file [sketch.js](munching-squares/sketch2.js)

* HTML file to run javascript in browser: [index.html](munching-squares/index2.html)

A GIF made from screen recording the animation; the real output is smoother:

![munching-squares/dropping-squares.gif](munching-squares/dropping-squares.gif)

## Falling squares with text

Adding some text to the animation

The code:

    t=0//Falling squares w text #p5js
    s='falling•squares•'
    draw=_=>{t++||createCanvas(W=784,H=512)+textAlign(CENTER,CENTER)+textSize(14)
    for(x=0;x<W;x+=16){y=x^t;fill(r=x&255,(x&127)*2,255-r);rect(x,v=y%H,16)
    fill(0);text(s[(x/16+floor(y/16))%16],x+8,v+8)}}

[View online](https://editor.p5js.org/KMoerman/sketches/VvHqk2a53)

The code on Github:

* Javascript code file [sketch.js](munching-squares/sketch3.js)

* HTML file to run javascript in browser: [index.html](munching-squares/index3.html)

A still from the animation:

![munching-squares/falling-squares-text.png](munching-squares/falling-squares-text.png)

## P. De Jong Attractor

A strange attractor defined by a system of equations which calculate new x,y values from the previous set. See reference page [Peter de Jong Attractors](https://paulbourke.net/fractals/peterdejong/)

    xn+1 = sin(a yn) - cos(b xn)
    yn+1 = sin(c xn) - cos(d yn)

a,b,c,d are the four parameters, tend to be sensitive to changes.

[View online](https://editor.p5js.org/KMoerman/sketches/AATnPmmJ6)

The code on Github:

* Javascript code file [sketch.js](p-de-jong-attractor/sketch.js)

* HTML file to run javascript in browser: [index.html](p-de-jong-attractor/index.html)

The created image:

![p-de-jong-attractor/p-de-jong.png](p-de-jong-attractor/p-de-jong.png)

## Sierpinski's dream

An animation which draws Sierpinki's triangles using only a OR function

    //Sierpiński's dream #p5js
    t=0;d=255
    draw=_=>{t++||createCanvas(W=2*(w=256),W)+background(0)
    for(k=W;k--;){y=k|t%W;x=(t-k)%W;stroke((y>w)*d,t&d,k&d);point(x,W-y);point(x,y)}}

[View online](https://editor.p5js.org/KMoerman/sketches/4ATj0wy0U)

The code on Github:

* Javascript code file [sketch.js](sierpinskis-dream/sketch.js)

* HTML file to run javascript in browser: [index.html](sierpinskis-dream/index.html)

A still from the animation:

![sierpinskis-dream/sierpinskis-dream.png](sierpinskis-dream/sierpinskis-dream.png)

## 'andxor' vibes

For this animation the code uses nested loops to visit each x,y position of one quarter of the image. The color of this position is determined by the basic form:

    x AND y XOR t

where t is a ever increasing time value
The other 3 quarters of the image are mirrored copies of the first.

    t=0;d=4,w=256//andxor vibes #p5js
    r=(x,y)=>rect(x,y,d)
    draw=_=>{t++||createCanvas(W=2*w-d,W)+noStroke()
    for(y=0;y<w;y+=d)for(x=0;x<w;x+=d){q=(x<<1)&(y<<1)^(t>>2)
    fill(q%257,(q%129)*2,(q%65)*4);r(x,y);r(x,v=W-y);r(u=W-x,y);r(u,v)}}

[View online](https://editor.p5js.org/KMoerman/sketches/Ydk3C-kvu)

[View animation on Youtube](https://youtube.com/shorts/GyZFgGQoy8w?feature=share)

The code on Github:

* Javascript code file [sketch.js](andxor-vibes/sketch.js)

* HTML file to run javascript in browser: [index.html](andxor-vibes/index.html)

A still from the animation:

![andxor-vibes/andxor-vibes.png](andxor-vibes/andxor-vibes.png)

## Shifting madness

For this version the code also uses nested loops to visit each x,y position of one quarter of the image, but the colors are determined by:

    (x-t) AND (y-t)

The other 3 quarters are coppied and flipped accordingly. It gives munching squares like patterns which move away from the center.

    t=0;d=4,w=256//shifting madness #p5js
    f=(k,l)=>{scale(k,l);image(c,-w,-w)}
    draw=_=>{t++||createCanvas(W=2*w,W)+noStroke()
    for(y=0;y<w;y+=d)for(x=0;x<w;x+=d){q=(x+t)&(y+t)
    fill(q&255,(q<<1)&255,(q<<2)&255);rect(x,y,d)}
    c=get(0,0,w,w);translate(w,w);f(1,-1);f(-1,1);f(1,-1)}


[View online](https://editor.p5js.org/KMoerman/sketches/w-MahJmnU)

[View animation on Youtube](https://youtube.com/shorts/M0LM4QfItpQ?feature=share)

The code on Github:

* Javascript code file [sketch2.js](andxor-vibes/sketch2.js)

* HTML file to run javascript in browser: [index2.html](andxor-vibes/index2.html)

A still from the animation:

![andxor-vibes/shifting-madness.png](andxor-vibes/shifting-madness.png)

## Minsky Crayons

This piece of code uses a variation of the Minky circle algorithm to draw random ellipses. These look a bit like a crayon was used. The ellipses are drawn by plotting x,y points while modifying x,y by:

    x=x - y>>e
	y=x + x>>d

where >> is bitwise right shift, e and d are parameters varied randomly, the initial values for x and y are changed according to 

   x=y=B&t

or 

   x=y=(B^t)&B

depending on the value of flag f which toggles in regular intervals

    t=0;B=255;f=0//Minsky Crayons #p5js
    draw=_=>{t||(createCanvas(W=2*B,W),n=noise)
    t&B?0:(background(0),f=1-f);f?x=y=B&t:x=y=(B^t)&B
    e=2+3*n(t+1);d=2+3*n(t+2);stroke(c=~~B*n(x,y,t++),(c<<2)&B,(c<<3)&B)
    translate(B,B);for(k=8e3;k--;){x-=y>>e;y+=x>>d;point(x,y)}}

The code on Github:

* Javascript code file [sketch.js](minsky-crayons/sketch.js)

* HTML file to run javascript in browser: [index.html](minsky-crayons/index.html)

A still from the animation:

![minsky-crayons/minsky-crayons.png](minsky-crayons/minsky-crayons.png)

## Hint of Mandelbrot

The outline of the classic Mandelbrot fractal appears as coloured dots move around. The size and color of the dots is governed by 

    l*sin(x*y+t)

where l is controlled by the Mandelbrot equation and gives the outline
x,y are coordinates in the image and t increases evrery frame

    t=0;s=10;b=255
    draw=_=>{t++||createCanvas(W=2*b,W)+noStroke();background(0)
    for(x=0;x<W;x+=s){r=x/W*3-2
    for(y=0;y<W;y+=s){i=y/W*3-1.5
    u=v=0;for(l=s;l--;){[u,v]=[u*u-v*v+r,2*u*v+i];if(mag(u,v)>2)break}
    q=l*sin((x*y+t)/s/2)
    fill((q*30)&b,(q*57)&b,(q*76)&b);circle(x,y,2+q)}}}

The code on Github:

* Javascript code file [sketch.js](hint-of-mandelbrod/sketch.js)

* HTML file to run javascript in browser: [index.html](hint-of-mandelbrod/index.html)

A still from the animation:

![minsky-crayons/minsky-crayons.png](hint-of-mandelbrod/hint-mandelbrod.png)


## Hint of Julia

The outline of the classic Julia fractal appears as squares change in size and color. The size and color of the dots is governed by 

    l*sin(m+t/30)

where l is controlled by the Julia equation and gives the outline
m is maximum magnitude which the fractal variable reached before the loop was terminated. 
t increases every frame

    t=0;s=8;b=255;f=x=>x/W*2.6-1.3//#p5js
    draw=_=>{t++||createCanvas(W=2*b,W)+noStroke();background(0)
    for(x=0;x<W;x+=s)for(y=0;y<W;y+=s){u=f(x);v=f(y)
    for(l=0;(l<s-2)&((m=mag(u,v))<2);l++)[u,v]=[u*u-v*v+.4,2*u*v+.35]
    q=sin(m+t/30);fill((m*b)&b,(q*b)&b,(m*q)&b);rect(x,y,l*q)}}

The code on Github:

* Javascript code file [sketch2.js](hint-of-mandelbrod/sketch2.js)

* HTML file to run javascript in browser: [index2.html](hint-of-mandelbrod/index2.html)

A still from the animation:

![hint-of-mandelbrod/hint-julia.png](hint-of-mandelbrod/hint-julia.png)

## Busy Mosaic

Coloured squares are continuously added to the image, together they reveal an pattern.

    s=6;t=0//BusyMozaic #p5js
    draw=_=>{t++||createCanvas(2*(W=225),2*(H=150))+background(0)
    for(x=0;x<2*W;x+=s){y=(x^t)%(2*H);y=s*~~(y/s)
    u=1.7*(x-W);v=1.7*(y-H)+150;d=~~abs(u**3/4E4-u+3*v-v**2/1E2)
    p=(d/s)%(s&t);fill(d%256,(d%128)*2,(d%32)*8);rect(x-p,y-p,2*p)}}

The code on Github:

* Javascript code file [sketch.js](busy-mosaic/sketch.js)

* HTML file to run javascript in browser: [index.html](busy-mosaic/index.html)

A still from the animation:

![busy-mosaic/busy-mozaic.png](busy-mosaic/busy-mozaic.png)

## Rule 110

This piece of code displays a [1D or elementary cellular automation](https://en.wikipedia.org/wiki/Elementary_cellular_automaton) and scrolls the content upwards to show successive generations. The rule is defined in a string variable. The status of the cells is kept in a array. The copy() function from the p5.js library is used for scolling.

[Rule 110](https://en.wikipedia.org/wiki/Rule_110) is used for the automation.

    N=63;s=6;g=Array(N).fill(t=0);g[0]=1;r="01110110"//Rule110 #p5js
    draw=_=>{t++||createCanvas(W=s*N,W)+noStroke()
    if(!(t%s)){h=[...g]
    for(k=0;k<N;){h[k]=r[(g[k?k-1:N-1]<<2)|(g[k]<<1)|g[k<N-1?k+1:0]]
    fill(h[k]*W,g[k]*W,0);rect(k++*s,W-1,s)};g=h}
    copy(0,1,W,H=W-1,0,0,W,H)}

The code on Github:

* Javascript code file [sketch.js](rule-110/sketch.js)

* HTML file to run javascript in browser: [index.html](rule-110/index.html)

A still from the animation:

![rule-110/rule-110.png](rule-110/rule-110.png)

## Pixels

This piece of code used the array pixels[] provided by the p5.js library. After a call to loadPixels() this array contains the RGBA values of each pixel in the image, after modifying the values a call to updatePixels() displays the changes.
This example uses a sort of moiré effect to generate the image.

    // pixels
    t=0
    draw=_=>{
    t||(createCanvas(W=350,W),pixelDensity(1),t=160,v=W/2)
    loadPixels()
    for(x=0;x<W;x++)
    for(y=0;y<W;y++){
    r=mag(x-v,y-v);p=sin(t*r)
    for(c=0;c<4;c++){
    pixels[4*(W*y+x)+c]=255*((c==3)||sin(.006*r+c-t)*p)}}
    t+=.001;updatePixels()
    }

The code on Github:

* Javascript code file [sketch.js](pixels/sketch.js)

* HTML file to run javascript in browser: [index.html](pixels/index.html)

A still from the animation:

![pixels/pixels.png](pixels/pixels.png)

## p5⁎js

The text p5⁎js is displayed consisting of dots that seem to move around and change color. The code first prints the text using a color which differs only one digit from the background. This is then used as a mask to draw the colored dots at the right places. For speed, the array pixels[] is used to sample the image. This array is automatically filled with the RGBA values of each image pixel after a call to loadPixels().

    t=0;b=255// #p5js
    draw=_=>{t++||createCanvas(W=768,H=304)+textSize(H)+pixelDensity(1)+noStroke()
    background(fill(1));text("p5⁎js",20,227);loadPixels()
    for(x=W;x-=8;)for(y=H;y-=8;){l=pixels[4*(W*y+x)]>0?8:3
    q=l*sin(x*y+t/10);fill(c=q*67&b,q*43&b,q*56&b);circle(x,y,q)}}

[View/ run this code online](https://editor.p5js.org/KMoerman/sketches/eVGKrUk-7)

The code on Github:

* Javascript code file [sketch.js](p5js/sketch.js)

* HTML file to run javascript in browser: [index.html](p5js/index.html)

A still from the animation:

![p5js/p5ja.png](p5js/p5ja.png)

## Swirl

This code generates a visual effect based on the equations of a sphere using spherical coordinates.

    x = R sin(u) cos(v)
    y = R sin(u) sin(v)
    z = R cos(u)

It plots small circles at x,y and uses part of z (cos(u) for the color. The intervals which u and v iterate over shift each frame using variable t. The effect is completed due to the varying step size for u and v which changes continuously, as the step size for u increases, the step size for v decreases.

    f=0;r=190,b=255// #p5js
    draw=_=>{f++||createCanvas(W=2*(w=200),W)+background(noStroke())
    f&3?0:background(0,8);dt=.8*sin(t=f/200)
    for(u=t;q=sin(u),p=cos(u),u<t+TAU;u+=1-dt)
    for(v=t;j=sin(v),k=cos(v),v<t+TAU;v+=1+dt)
    {fill(c=b*j,b*p,b-c);circle(w+r*q*k,w+r*q*j,5*q)}}

[View/ run this code online](https://editor.p5js.org/KMoerman/sketches/eVGKrUk-7)

The code on Github:

* Javascript code file [sketch.js](swirl/sketch.js)

* HTML file to run javascript in browser: [index.html](swirl/index.html)

A still from the animation:

![swirl/swirl.png](swirl/swirl.png)

## Swirl 3D

Using the same math from previous 'Swirl' based on the equations of a sphere using spherical coordinates.

    X = R sin(u) cos(v)
    Y = R sin(u) sin(v)
    Z = R cos(u)

this version defines the y coordinate for plotting as

    yplot = Y/sqrt(2)  + Z/sqrt(2)

Which shows the sphere at a fixed viewing angle.

    f=0;r=230;b=255;d=r/1.41//Swirl3D #p5js
    draw=_=>{f++||createCanvas(W=2*b,W)+background(0)+noStroke()
    background(0,6);dt=.2*sin(t=f/b)
    for(u=t;q=sin(u),p=cos(u),u<t+TAU;u+=.3+dt)
    for(v=t;j=sin(v),k=cos(v),v<t+TAU;v+=.3-dt)
    {fill(b*q,c=b*p,b-c);circle(b+r*q*k,b+d*p+d*q*j,2-p)}}

[View/ run this code online](https://editor.p5js.org/KMoerman/sketches/5gUOA3EwW)

The code on Github:

* Javascript code file [sketch.js](swirl/sketch2.js)

* HTML file to run javascript in browser: [index.html](swirl/index2.html)

A still from the animation:

![swirl/swirl.png](swirl/swirl3D.png)

## Torus

This version puts the points on the surface of a torus.

    X = (2R + Rcos(v))cos(u)
    Y = (2R + Rcos(v))sin(u)
    Z = R sin(v)

The 3D torus is plotted on the 2D image as

    xplot = X
	yplot = .7Y + .7Z

Where the factor .7 approximates 1/sqrt(2)

The code:	

    f=0;b=255;R=80//Torus #p5js #Processing
    draw=_=>{f||createCanvas(W=2*b,W)+noStroke()
    background(0,f?10:b)
    for(v=t=f++/b;w=5-4*sin(v),v<t+TAU;v+=.2)
    for(u=v/w;k=2*R+R*cos(V=v+t),fill(b*sin(U=u+t),w*35,b*sin(V)),u<v/w+TAU;u+=.3)
    circle(b+k*cos(U),b+.7*k*sin(U)+.7*R*sin(V),2)}

[View/run this online](https://editor.p5js.org/KMoerman/sketches/Ylz4eH6Kq)

The code on Github:

* Javascript code file [sketch.js](swirl/sketch4.js)

* HTML file to run javascript in browser: [index.html](swirl/index4.html)

A still from the animation:

![swirl/swirl.png](swirl/torus.png)

# King"s Dream

This script draws the King's Dream fractal defined by iterating the x,y values through the following function

    x = sin(a*x) + b*sin(a*y)
    y = sin(c*x) + d*sin(c*y)

with constants of 

    a = 2.88
    b = -0.77
    c = -0.97
    d = 0.75

and initial values of x=2, y=0 

The code:

    t=0;x=y=2;B=255;f=x=>8*~~(16*x+33)//#p5js
    draw=_=>{t||(createCanvas(W=2*B,W),noStroke(),s=sin);background(0,t++?6:B)
    for(k=750;k--;){[x,y]=[s(2.88*x)-.77*s(2.88*y),s(-.97*x)+.75*s(-.97*y)]
    p=get(u=f(x),v=f(y));q=8*s(u*v/10-t/30);p[0]+=8*q;p[1]+=8;p[2]-=9*q
    fill(p);circle(u,v,q)}}

[View/run this online](https://editor.p5js.org/KMoerman/sketches/NDSPNULEA)

The code on Github:

* Javascript code file [sketch.js](king-s-dream-fractal/sketch.js)

* HTML file to run javascript in browser: [index.html](king-s-dream-fractal/index.html)

A still from the animation:

![swirl/swirl.png](king-s-dream-fractal/kings-dream.png)

## Busy Mandelbrot

This piece of code combines the Mandelbrot fractal with moving patterns in a grid of small disks.

The color and size of each disk is defined by

    c = (x*y*2-t)&255
	
 	x,y coordinates of the grid, t the is ever increasing time variable
	the operation &255 constrains c within 0..255

The code:

    t=0;s=9,n=25,B=255// #p5js
    draw=_=>{t++||createCanvas(W=2*s*n,W)+textSize(s)+noStroke()+background(0)
    for(x=W;r=x/W*2.6-2,x-=s;)for(y=W;i=y/W*2.3-1.2,y-=s;)
    {u=v=0;for(l=s;mag(u,v)<2&&l--;)[u,v]=[u*u-v*v+r,2*u*v+i]
    c=(x*y*2-t)&B;fill(k=(c<n)*B,k,c);circle(x,y,(d=s-l-2)>2?d:2)}}

[View/run this online](https://editor.p5js.org/KMoerman/sketches/ZWUGFCsht)

The code on Github:

* Javascript code file [sketch.js](busy-mandelbrot/sketch.js)

* HTML file to run javascript in browser: [index.html](busy-mandelbrot/index.html)

A still from the animation:

![swirl/swirl.png](busy-mandelbrot/busy-mandelbrot.png)

## Busy P5*js

Amidst patterns of colored disks the text 'p5*js' periodically appears. The text is drawn first in a color only one digit brighter then black. Then the p5 function loadPixels() puts the RGBA data of each pixel in the array pixels[].
This array is used to influence the moving patterns.

    t=0;B=255// #p5js
    draw=_=>{t++||createCanvas(W=567,333)+textSize(230)+pixelDensity(1)+noStroke()
    background(fill(1));text("p5⁎js",10,230);loadPixels()
    for(y=35;Y=y*9,y--;)for(x=61;X=x*9,x--;)
    {l=pixels[4*(W*Y+X)]?2e-2/x:1
    d=(x*y*98*l-t)&B;fill(q=(d<40?B:0),q*l,d);rect(X,Y,7)}}

[View/run this online](https://editor.p5js.org/KMoerman/sketches/MfOGJedV4)

The code on Github:

* Javascript code file [sketch2.js](p5js/sketch2.js)

* HTML file to run javascript in browser: [index2.html](p5js/index2.html)

A still from the animation:

![swirl/swirl.png](p5js/busy-p5js.png)

## Cubic Henon

Displaying a Cubic Henon map, found on this page:

[http://www.3d-meier.de/tut19/Seite154.html](http://www.3d-meier.de/tut19/Seite154.html)

The x,y coordinates of the points are mapped through

    x = 1.5*x-x**3-y
    y = x

The code:

    f=s=0;c=230;B=255//Cubic Henon #p5js
    draw=_=>{f++||createCanvas(W=2*B,W)+noStroke()+background(0)
    for(m=10;m--;){
    x=y=.8*sqrt(((s^f)%80)/80);fill(r=(s++)&B,(3*r+f)&B,(6*r+f)&B)
    for(k=~~(2e3*abs(x));k--;)
    {[x,y]=[1.5*x-x**3-y,x];rect(~~(B+x*c),~~(B+y*c),1)}}}

[View/run this online](https://editor.p5js.org/KMoerman/sketches/LKkO2zVks)

The code on Github:

* Javascript code file [sketch.js](cubic-henon/sketch.js)

* HTML file to run javascript in browser: [index.html](cubic-henon/index.html)

A still from the animation:

![cubic-henon/cubic-henon.png](cubic-henon/cubic-henon.png)

## Alien Fireworks
Mapping the x,y coordinates through

    x = sin(x*x-y*y+a)
    y = sin(2*x*y+b)

Whera a,b are parameters, b ramps from 0 to 2*pi, each time b reaches 0 the second parameter a is decreased one step on it's own ramp from 2*pi towards zero.

    t=x=y=a=0;d=2e-6;B=255// #p5js
    draw=_=>{t||(createCanvas(W=2*B,W),noStroke(),P=b=TAU,S=sin)
    t&3?0:background(0,t?8:B);fill(B*S(h=(x+y)*3),B*S(h+2),B*S(h+4))
    for(k=1e4;k--;){b<P?b+=d:(b=0,a>0?a-=d:a=P);
    [x,y]=[S(x*x-y*y+a),S(2*x*y+b)];rect(B+B*x,B-B*y,1)}
    [x,y]=[y,x];t++}

[View/run this online](https://editor.p5js.org/KMoerman/sketches/sXq58AEnx)

The code on Github:

* Javascript code file [sketch.js](alien-fireworks/sketch.js)

* HTML file to run javascript in browser: [index.html](alien-fireworks/index.html)

Some still images from the animation:

![alien-fireworks/alien-fireworks-1.png](alien-fireworks/alien-fireworks-1.png)

![alien-fireworks/alien-fireworks-2.png](alien-fireworks/alien-fireworks-2.png)

## Lorenz Attractor

The code explores the 3D mode of p5.js by specifying WEBGL when creating the canvas

    createCanvas(W=800,W,WEBGL)

A solution to the Lorenz attractor is calculated using an Euler approximation

    x = x+10*(y-x)*h
    y = y+((28-z)*x-y)*h
    z = z+(x*y-2.7*z)*h

Where h is the time step

    t=0;h=.01;B=255//Lorenz #p5js
    draw=_=>{t++||createCanvas(W=800,W,WEBGL)+noStroke(fill(B,B,0))
    rotate(t/30,[0,1,0]);background(0);x=y=z=2.9
    for(k=4e3;k--;){[x,y,z]=[x+10*(y-x)*h,y+((28-z)*x-y)*h,z+(x*y-2.7*z)*h]
    push();translate(10*y,260-10*z,14*x);pop(box(1.5))}}

[View/run this online](https://editor.p5js.org/KMoerman/sketches/WV7Fva1cu)

The code on Github:

* Javascript code file [sketch.js](lorenz/sketch.js)

* HTML file to run javascript in browser: [index.html](lorenz/index.html)

A animated GIF generated using the saveGif() function of p5.js

![lorenz/Lorenz.gif](lorenz/Lorenz.gif)

## Dynamic Mandala

Each frame this code plots a set of disks with same color and size. The size, position and color changes the next frame.

A mandala like figure is build up which keeps changing continuously.

    t=0;w=250;D=30;S=9,B=255//Dynamic Mandala #p5js
    draw=_=>{t++||(createCanvas(W=2*w,W),noStroke(),background(0),f=random)
    R=f(q=w-D);a=f(T=TAU/S);r=f(D*(.1+.9*R/q))
    fill(t&B,(5*t)&B,(25*t)&B)
    for(s=0;s<TAU;s+=T)
    for(p=2;p--;)circle(w+R*cos(A=s+a-p*2*a),w+R*sin(A),r)}

[View/run this online](https://editor.p5js.org/KMoerman/sketches/8kbpiX0QC)

The code on Github:

* Javascript code file [sketch.js](dynamic-mandala/sketch.js)

* HTML file to run javascript in browser: [index.html](dynamic-mandala/index.html)

A still image from the ever changing output;

![dynamic-mandala/dynamic-mandala.png](dynamic-mandala/dynamic-mandala.png)


## Ripples

Colored disks do not move but change in size to generate ripples emanating from the center of the image.

    f=0;B=255;N=18;d=12;w=N*d// #p5js
    draw=_=>{f++||(createCanvas(W=2*w,W),noStroke(),c=circle)
    background(0)
    for(m=N;m--;)for(k=N;k--;)
    {z=(m*k/8+f/6)%d-d/2;fill(r=(56*(m^k))&B,(r*3)&B,B-r)
    c(x=d+d*m,y=d+d*k,Z=2*z);c(X=W-d*m-d,y,Z);c(x,Y=W-d*k-d,Z);c(X,Y,Z)}}


[View/run this online](https://editor.p5js.org/KMoerman/sketches/9e-4yqCwe)

The code on Github:

* Javascript code file [sketch.js](ripples/sketch.js)

* HTML file to run javascript in browser: [index.html](ripples/index.html)

A still image from the ever changing output;

![ripples/ripples.png](ripples/ripples.png)

## The Glitch

Layers of squares seem to display ever changing colored patterns

    f=0;B=255;N=20;s=12;w=s*N// #p5js
    g=x=>s*sin(5*x)
    draw=_=>{f++||(createCanvas(W=2*w,W),r=rect);background(0)
    for(m=N;m--;)for(k=N;k--;)
    {q=f/W+(k^m)/55;fill(c=(q*B)&B,(2*c)&B,B-c)
    r(x=m*s,y=k*s,V=g(q-f/w),H=g(q+f/B))
    r(x,Y=W-y-s,V,H);r(X=W-x-s,y,V,H);r(X,Y,V,H)}}


[View/run this online](https://editor.p5js.org/KMoerman/sketches/RUufszwRt)

The code on Github:

* Javascript code file [sketch.js](the-glitch/sketch.js)

* HTML file to run javascript in browser: [index.html](the-glitch/index.html)

A still image from the ever changing output;

![the-glitch/the-glitch.png](the-glitch/the-glitch.png)

## Spherical Rosette to Rings

A figure evolves between a rosette shape to a series of rings, revealing that the figure lies on the surface of a sphere.

    f=0;r=240;s=.7*r;b=255// #p5js
    draw=_=>{f||createCanvas(W=2*b,W)+noStroke()
    background(0,f?8:b);d=.39*cos(f++/W)
    for(u=0;q=sin(u),p=cos(u),fill(m=b-p*b,c=b-q*b,b+c-m),u<TAU;u+=.4-d)
    for(v=u;j=sin(v+u),k=cos(v+u),v<u+TAU;v+=.4+d)
    rect(b+r*q*k,b+s*q*j+s*p,2+q*j)}


[View/run this online](https://editor.p5js.org/KMoerman/sketches/Sr6VY97nR)

The code on Github:

* Javascript code file [sketch.js](spherical-rosette-to-rings/sketch.js)

* HTML file to run javascript in browser: [index.html](spherical-rosette-to-rings/index.html)

A still image from the ever changing output;

![spherical-rosette-to-rings/spherical-rosette-to-rings.png](spherical-rosette-to-rings/spherical-rosette-to-rings.png)

## Galaxy

Rotating Galaxy is based on [BASIC code shown by Eric Schraf in a post in the FB group "BASIC Programming Language"](https://www.facebook.com/groups/2057165187928233/permalink/3970851503226249/)

    t=0;w=255
    draw=_=>{t++||(createCanvas(W=2*w,W),noStroke(),r=random)
    background(randomSeed(1))
    for(n=1e4;n--;){d=log(r()+6e-5);a=TAU*r();u=42*d*sin(a);v=35*d*cos(a)
    c=cos(D=3*d+t/60);s=sin(D);x=u*c+v*s;y=-u*s+v*c+r()*14
    X=1.4*x+.6*y;Y=.2*x+.8*y;fill(w,w+130*d,0);rect(w+X,w+Y,2)}}

[View/run this online](https://editor.p5js.org/KMoerman/sketches/9xQdl9Wr6)

The code on Github:

* Javascript code file [sketch.js](galaxy/sketch.js)

* HTML file to run javascript in browser: [index.html](galaxy/index.html)

An animated GIF showing the output:

![galaxy/galaxy.gif](galaxy/galaxy.gif)

## Aizawa Attractor

This code displays a rotating rendering of the [Aizawa Attractor](http://www.3d-meier.de/tut19/Seite3.html) using an Euler approximation.

    xnew = x+((z-.7)*x-3.5*y)*h
	ynew = y+(3.5*x+(z-.7)*y)*h
	znew = z+(.6+.95*z-z**3/3-(x*x+y*y)*(1+.25*z)+.1*z*x**3)*h

h is the time step for the Euler approximation equal to 0.01

The code uses the 3D features of p5*js by specifying WEBGL as argument in createCanvas()


    t=0;h=.01;f=210
    draw=_=>{t++||createCanvas(W=800,W,WEBGL)+noStroke()
    rotate(t/30,[0,x=y=z=1,0]);background(0)
    for(k=1e4;k--;){[x,y,z]=[x+((z-.7)*x-3.5*y)*h,y+(3.5*x+(z-.7)*y)*h,z+(.6+.95*z-z**3/3-(x*x+y*y)*(1+.25*z)+.1*z*x**3)*h];
    push();translate(f*x,f*z-90,f*y);pop(box(2))}}

[View this online. It will run very slowly online, best is to use the code file sketch.js and html file index.html to run the code in a browser locally.](https://editor.p5js.org/KMoerman/sketches/TnWNxuqVy)

The code on Github:

* Javascript code file [sketch.js](aizawa-attractor/sketch.js)

* HTML file to run javascript in browser: [index.html](aizawa-attractor/index.html)

An animated GIF showing the output:

![aizawa-attractor/aizawa-attractor-short.gif](aizawa-attractor/aizawa-attractor-short.gif)

## Hopalong Fractal

A rendering of the Hopalong Fractal. Colored points are drawn at coordinates x,y. The coordinates are continuously modified according to:

    xnew = y-1-sqrt(abs(b*x-1-c))*Math.sign(x-1)
	ynew = a-x-1

The color is defined by counter T.

    t=T=0;B=255;w=300;a=4;b=6;c=2;x=.7;y=-.3//Hopalong Fractal #p5js
    draw=_=>{t++||createCanvas(W=2*w,W)+background(0)+noStroke()
    for(m=10;fill(T%B,(3*T)&B,(5*T++)&B),m--;)
    for(k=3e3;k--;){[x,y]=[y-1-sqrt(abs(b*x-1-c))*Math.sign(x-1),a-x-1];
    rect(X=w+x,Y=w+y,1)}}

[View/run this online](https://editor.p5js.org/KMoerman/sketches/fohmRq5Jj)

The code on Github:

* Javascript code file [sketch.js](hopalong-fractal/sketch.js)

* HTML file to run javascript in browser: [index.html](hopalong-fractal/index.html)

A still image from the ever changing output:

![hopalong-fractal/hopalong.png](hopalong-fractal/hopalong.png)

## Logistic Eye

logistic-eye

Using the Logistic Map equation to determine the next polar coordinates of each point.

    rnew = a*r*(1-r)
    angle-new = a*angle*(1-angle)

The calculation of x,y is modified to generate a spiral effect bt adding r*3 and to make the image rotating by adding t/90 to the original angle.

	x=r*cos(PI*angle-t/90+r*3)
	y=R*sin(PI*angle-t/90+r*3)
	
The code as usual less then 280 characters

    t=0;b=255;a=4// #p5js
    draw=_=>{t||createCanvas(W=2*b,W)+noStroke()+fill(0,b,0)
    background(0,t?50:b)
    r=d=.5;a=3.8+.2*sin(T=t++/b);A=3.8+.2*sin(T+2)
    for(k=3e3;k--;){r=a*r*(1-r);d=A*d*(1-d)
    x=(R=b*r)*cos(D=PI*d-t/90+r*3);y=R*sin(D)
    rect(b+x,b+y,1);rect(b-x,b-y,1)}}

[View/run this online](https://editor.p5js.org/KMoerman/sketches/uARoYj8gn)

The code on Github:

* Javascript code file [sketch.js](logistic-eye/sketch.js)

* HTML file to run javascript in browser: [index.html](logistic-eye/index.html)

A still image from the ever changing output:

![logistic-eye/logistic-eye.png](logistic-eye/logistic-eye.png)

## Gumowski Mira Attractor

A rendering of the [Gumowski Mira attractor](https://paulbourke.net/fractals/GumowskiMira/)

Colored points are drawn at coordinates x,y. 
The coordinates are continuously modified according to:

    f(x) = a*x+2*(1-a)*x*x/(1+x*x)**2
	xnew = y+f(x)
	ynew = f(xnew)-x

The initial values for x,y and parameter a are continuously varied.

    t=T=0;B=255;w=300// #GumowskiMira #p5js
    f=x=>a*x+2*(1-a)*x*x/(1+x*x)**2
    draw=_=>{t++||createCanvas(W=2*w,W)+noStroke()
    background(0,T?8:B);x=y=4+4*sin(t/20);a=-.7-sin(t/70)/99
    for(m=10;fill(T%B,(w+T)%B,(W+T++)%B),m--;)
    for(k=1e3;k--;){x=y+f(u=x);y=f(x)-u;rect(w+y*17,w+x*17,2)}}

[View/run this online](https://editor.p5js.org/KMoerman/sketches/36lgv2apG)

The code on Github:

* Javascript code file [sketch.js](gumowski_mira/sketch.js)

* HTML file to run javascript in browser: [index.html](gumowski_mira/index.html)

A still image from the ever changing output:

![gumowski_mira/gumowski_mira.png](gumowski_mira/gumowski_mira.png)

## Aizawa Attractor 2D

This version also displays the Aizawa attractor but does not use the 3D features of p5*js.


    t=0;h=.01;f=180;w=300
    draw=_=>{createCanvas(2*w,2*w);noStroke(fill(w));background(x=y=z=1);c=cos(T=t++/50);s=sin(T)
    for(k=1e4;k--;){[x,y,z]=[x+((z-.7)*x-3.5*y)*h,y+(3.5*x+(z-.7)*y)*h,z+(.6+.95*z-z**3/3-(x*x+y*y)*(1+.25*z)+.1*z*x**3)*h];
    rect(w+f*(x*c-y*s),w+f*z-110,x*s+y*c+3)}}
	
[View/run this online](https://editor.p5js.org/KMoerman/sketches/N554zI_nz)

The code on Github:

* Javascript code file [sketch.js](aizawa-2d/sketch.js)

* HTML file to run javascript in browser: [index.html](aizawa-2d/index.html)

An animated GIF showing the output:

![aizawa-2d/aizawa-2d-cut.gif](aizawa-2d/aizawa-2d-cut.gif)

## Flame Attractor

Using [info found online](http://www.3d-meier.de/tut19/Seite73.html)

Each frame series of points are drawn with coordinates that are modified as following:

    xnew = a*x/(1+y*y)-y/(1+x*x)
    ynew = x

Parameter a and initial values for x, y are modified continuously.

    t=T=0;B=255;w=300// #p5js
    draw=_=>{t||createCanvas(W=2*w,W)+noStroke();t&3?0:background(0,t?8:B)
    for(m=15;x=.5+.4*sin(T/500),y=.5+.4*cos(T/600),a=1.5-.4    sin(T++/900),m--;)
    for(k=~~(x*99);[x,y]=[a*x/(1+y*y)-y/(1+x*x),x],k--;)
    rect(w+x*99,w-y*99,2);fill(a*170,x*B,y*B,99);t++}


[View/run this online](https://editor.p5js.org/KMoerman/sketches/xiWeTM9NV)

The code on Github:

* Javascript code file [sketch.js](flame-attractor/sketch.js)

* HTML file to run javascript in browser: [index.html](flame-attractor/index.html)

A still image from the ever changing output:

![flame-attractor/flame-attractor.png](flame-attractor/flame-attractor.png)

## Pulsating Orbits

Each frame series of points are drawn with coordinates that are modified as following:

    xnew = sin(a*x-.95*y)
	ynew = x

The initial values for x and y are changing continuously.

    t=T=0;B=255;w=300//Pulsating Orbits #p5js
    draw=_=>{t||createCanvas(W=2*w,W)+noStroke()
    t&1?0:background(0,t?16:B)
    for(m=99;m--;){x=y=.5+.5*sin(q=T++/5e3);a=sin(q/TAU)
    fill(c=B*x,B*abs(a),B-c)
    for(k=~~(x*99);[x,y]=[sin(a*x-.95*y),x],k--;)
    rect(w+x*w,w-y*w,2)}t++}

[View/run this online](https://editor.p5js.org/KMoerman/sketches/sjiNQ2CaJ)

The code on Github:

* Javascript code file [sketch.js](pulsating-orbits/sketch.js)

* HTML file to run javascript in browser: [index.html](pulsating-orbits/index.html)

A still image from the ever changing output:

![pulsating-orbits/pulsating-orbits.png](pulsating-orbits/pulsating-orbits.png)

## Alien Whirl

Each frame series of points are drawn with coordinates that are modified as following:

    xnew = sin(a*x-b*x**3-.9*y)
    ynew = x

The initial values of x and y are ramped from 0 to 60. The values of parameters a and b are also changing more slowly.

    t=T=0;B=255;w=300;s=60// #p5js
    draw=_=>{t||createCanvas(W=2*w,W)+noStroke()
    t&1?0:background(0,t?16:B)
    for(m=99;m--;){x=y=(T++%s)/s;a=sin(q=T/2e4);b=cos(q*PI)
    fill(c=B*x,B*abs(a),B-c)
    for(k=~~(x*60);[x,y]=[sin(a*x-b*x**3-.9*y),x],k--;)
    rect(w+x*w,w-y*w,2)}t++}


[View/run this online](https://editor.p5js.org/KMoerman/sketches/sJY0hMou7)

The code on Github:

* Javascript code file [sketch.js](alien-whirl/sketch.js)

* HTML file to run javascript in browser: [index.html](alien-whirl/index.html)

A still image from the ever changing output;

![alien-whirl/alien-whirl.png](alien-whirl/alien-whirl.png)

## Alian Whirl 2

A variation of the first version. There is only one parameter a, initial values forx and y are now different.

    t=T=0;B=255;s=99//Alien Whirl2 #p5js
    draw=_=>{t||createCanvas(W=2*B,W)+noStroke()
    t&1?0:background(0,t?16:B)
    for(m=s;m--;){x=(T++%s)/s;y=sin(q=T/7e3);a=cos(q/PI)
    fill(B*x,B*abs(y),B*abs(a))
    for(k=40;[x,y]=[sin(a*x-x**17-.9*y),x],k--;)
    rect(B+x*B,B-y*B,2)}t++}

[View/run this online](https://editor.p5js.org/KMoerman/sketches/LxqoyhP1p)

The code on Github:

* Javascript code file [sketch.js](alien-whirl/sketch2.js)

* HTML file to run javascript in browser: [index.html](alien-whirl/index2.html)

A still image from the ever changing output:

![alien-whirl/alien-whirl.png](alien-whirl/alien-whirl2.png)

## Golden Wave

Using the loadPixels() and updatePixels() functions the RGBA data of the image pixels is modified directly. 

    t=0;w=300// #p5js
    draw=_=>{t++||createCanvas(W=2*w,W)+pixelDensity(1)
    loadPixels();p=pixels
    for(x=W;q=1+.1*sin(x+t/16),X=W+x**3,x--;)
    for(y=W;y--;){
    p[k=4*(y*W+x)]=p[k+1]=(X-q*abs(y-w)-t/6)%255
    p[k+3]=255}
    updatePixels()}

[View/run this online](https://editor.p5js.org/KMoerman/sketches/dVseRrV3Y)

The code on Github:

* Javascript code file [sketch.js](golden-wave/sketch.js)

* HTML file to run javascript in browser: [index.html](golden-wave/index.html)

A still image from the ever changing output;

![golden-wave/golden-wave.png](golden-wave/golden-wave.png)

## Swirling Sphere

A sphere made up of individual colored disks rotates around it's vertical axis. The color of the disks changes creating swirling patterns. 

    f=0;B=255;w=250;R=220;N=35// #p5js
    draw=_=>{f++||createCanvas(W=2*w,W)+noStroke();background(0)
    for(m=0,t=0;D=2*m+f/R,t<=PI;m++,t+=PI/N)for(k=f,d=D-PI;d<D+PI;k++,d+=TAU/N)
    {fill((c=k*m/6)%B,(2*c)&B,(3*c)&B)
    circle(w+R*(s=sin(t))*cos(d),w+.7*R*(y=s*sin(d))+.7*R*cos(t),5+4*y)}}

[View/run this online](https://editor.p5js.org/KMoerman/sketches/T_g0SBqax)

The code on Github:

* Javascript code file [sketch.js](swirling-sphere/sketch.js)

* HTML file to run javascript in browser: [index.html](swirling-sphere/index.html)

A still image from the ever changing output;

![swirling-sphere/swirling-sphere.png](swirling-sphere/swirling-sphere.png)

## Swirling Sphere 2

A sphere made up of individual colored disks rotates around it's vertical axis. The top rotates faster then the bottom twisting the pattern of colored disks until the sphere seems to end up back at it's starting point.

    f=0;B=255;R=230;r=.7*R;N=40// #p5js
    draw=_=>{f++||createCanvas(W=2*B,W)+noStroke();background(0)
    for(m=0,t=0;D=(m+5)*f/7e3,t<=PI;m++,t+=PI/N)
    for(k=0,d=D-PI;d<D+PI;k++,d+=TAU/N)
    {fill(c=(k&1)*B,(k&2)*B,B-c)
    circle(B+R*(s=sin(t))*cos(d),B+r*(y=s*sin(d))+r*(z=cos(t)),4+2*y-z)}}


[View/run this online](https://editor.p5js.org/KMoerman/sketches/4xJGY_xKA)

The code on Github:

* Javascript code file [sketch.js](swirling-sphere2/sketch.js)

* HTML file to run javascript in browser: [index.html](swirling-sphere2/index.html)

A still image from the ever changing output;

![swirling-sphere2/swirling-sphere.png](swirling-sphere2/swirling-sphere2.png)		

## Dancing Sphere

dancing-sphere

A sphere made up of individual colored disks twists around it's vertical axis continuously changing rotation direction. 

    f=0;B=255;R=230;r=.7*R;N=45// #p5js
    draw=_=>{f++||createCanvas(W=2*B,W)+noStroke();background(0)
    for(m=0,t=0;D=sin(2*m/N+f/50),t<=PI;m++,t+=PI/N)for(k=0,d=D-PI;d<D+PI;k++,d+=TAU/N)
    {fill(c=(k&3)*B,(m&4)*B,B-c)
    circle(B+R*(s=sin(t))*cos(d),B+r*(y=s*sin(d))+r*(z=cos(t)),4+2*y-z)}}


[View/run this online](https://editor.p5js.org/KMoerman/sketches/_PX7FiOaE)

The code on Github:

* Javascript code file [sketch.js](dancing-sphere/sketch.js)

* HTML file to run javascript in browser: [index.html](dancing-sphere/index.html)

A still image from the ever changing output;

![dancing-sphere/dancing-sphere.png](dancing-sphere/dancing-sphere.png)

## Christmas

A christmas decoration is drawn with changing colors using less then 280 characters as usual.

    t=0;B=255// #p5js
    setup=_=>{createCanvas(W=2*B,W);noStroke()
    for(y=W;y--;){fill(0,0,u=190-B*y/W);rect(0,y,W,1);fill(B,u);rect(random(W),y,2)}}
    draw=_=>{k=0;P=t++>>5;for(a=55;fill(c=((P^k++)&3)*B,(c&1)*B,B-c),a>0;a-=12/(4+a))
    circle(B+(r=a*3)*cos(a),30+8*a+.2*r*(q=sin(a)),9+4*q)}
	
[View/run this online](https://editor.p5js.org/KMoerman/sketches/3DrzwBQ92)

The code on Github:

* Javascript code file [sketch.js](christmas/sketch.js)

* HTML file to run javascript in browser: [index.html](christmas/index.html)

A still image from the ever changing output;

![christmas/christmas.png](christmas/christmas.png)


