let input=document.querySelector("#input");
let button=document.querySelector("#search");
let image=document.querySelector("#img");
button.addEventListener("click",()=>{
    let text=input.value;
    let k=text.length;
    console.log(k);
    console.log(text[0]);
    image.innerHTML="";
    for(let i=0;i<k;i++){
        if(text[i]=='A'||text[i]=='a'){
            image.innerHTML=image.innerHTML +'<img src="A1.jpg">'
        }
        if(text[i]=='B'||text[i]=='b'){
            image.innerHTML=image.innerHTML +'<img src="B1.jpg">'
        }
        if(text[i]=='C'||text[i]=='c'){
            image.innerHTML=image.innerHTML +'<img src="C1.jpg">'
        }
        if(text[i]=='D'||text[i]=='d'){
            image.innerHTML=image.innerHTML +'<img src="D1.jpg">'
        }
        if(text[i]=='E'||text[i]=='e'){
            image.innerHTML=image.innerHTML +'<img src="E1.jpg">'
        }
        if(text[i]=='F'||text[i]=='f'){
            image.innerHTML=image.innerHTML +'<img src="F1.jpg">'
        }
        if(text[i]=='G'||text[i]=='g'){
            image.innerHTML=image.innerHTML +'<img src="G1.jpg">'
        }
        if(text[i]=='H'||text[i]=='h'){
            image.innerHTML=image.innerHTML +'<img src="H1.jpg">'
        }
        if(text[i]=='I'||text[i]=='i'){
            image.innerHTML=image.innerHTML +'<img src="I1.jpg">'
        }
        if(text[i]=='J'||text[i]=='j'){
            image.innerHTML=image.innerHTML +'<img src="J1.jpg">'
        }
        if(text[i]=='K'||text[i]=='k'){
            image.innerHTML=image.innerHTML +'<img src="K1.jpg">'
        }
        if(text[i]=='L'||text[i]=='l'){
            image.innerHTML=image.innerHTML +'<img src="L1.jpg">'
        }
        if(text[i]=='M'||text[i]=='m'){
            image.innerHTML=image.innerHTML +'<img src="M1.jpg">'
        }
        if(text[i]=='N'||text[i]=='n'){
            image.innerHTML=image.innerHTML +'<img src="N1.jpg">'
        }
        if(text[i]=='O'||text[i]=='o'){
            image.innerHTML=image.innerHTML +'<img src="O1.jpg">'
        }
        if(text[i]=='P'||text[i]=='p'){
            image.innerHTML=image.innerHTML +'<img src="P1.jpg">'
        }
        if(text[i]=='Q'||text[i]=='q'){
            image.innerHTML=image.innerHTML +'<img src="Q1.jpg">'
        }
        if(text[i]=='R'||text[i]=='r'){
            image.innerHTML=image.innerHTML +'<img src="R1.jpg">'
        }
        if(text[i]=='S'||text[i]=='s'){
            image.innerHTML=image.innerHTML +'<img src="S1.jpg">'
        }
        if(text[i]=='T'||text[i]=='t'){
            image.innerHTML=image.innerHTML +'<img src="T1.jpg">'
        }
        if(text[i]=='U'||text[i]=='u'){
            image.innerHTML=image.innerHTML +'<img src="U1.jpg">'
        }
        if(text[i]=='V'||text[i]=='v'){
            image.innerHTML=image.innerHTML +'<img src="V1.jpg">'
        }
        if(text[i]=='W'||text[i]=='w'){
            image.innerHTML=image.innerHTML +'<img src="W1.jpg">'
        }
        if(text[i]=='X'||text[i]=='x'){
            image.innerHTML=image.innerHTML +'<img src="X1.jpg">'
        }
        if(text[i]=='Y'||text[i]=='y'){
            image.innerHTML=image.innerHTML +'<img src="Y1.jpg">'
        }
        if(text[i]=='Z'||text[i]=='z'){
            image.innerHTML=image.innerHTML +'<img src="Z1.jpg">'
        }

    }
});