let num1 =2
 let num2 = 34
 let num3 = 2
 
 function numcheck(){
    a= num1;
    b = num2;
    c = num3;
    if( (a > b )  && (a > c)){
        result.textContent=" a islargest number"
    }
    else if((b> a)&& (b>c)){
        result.textContent="b is largest"
    }
    else{
        result.textContent="c is largest"
    }
 }
 
 function check(){
    let ch = (document.getElementById("check2").value)
    if(ch == "red"){
        sresult.textContent= "stop"
    }
    else if (ch == "green"){
        sresult.textContent= "go"
    }
    else if (ch =="yellow"){
        sresult.textContent="wait"
    }
    else{
        sresult.textContent="invalid"
    }
 }

 function checkage(){
    let ga = (document.getElementById("agee").value)
    if (ga <= 18){
        asss.textContent="elegible to drive" 
    }
 }