let birinchiSon = ""
function hisobla(event, knopka) {
    let input = document.querySelector("input")
    let sonlar = "0123456789"
    let amallar = "+-*/"

    if (sonlar.includes(knopka.innerText)) {
        birinchiSon += knopka.innerText
        console.log(birinchiSon);
        input.value = birinchiSon
    }
    else if (knopka.innerHTML == "Clear") {
        birinchiSon = ""
        console.log("Tozalandi");
        input.value = birinchiSon
    }
    else if(amallar.includes(knopka.innerText)){
        birinchiSon += knopka.innerHTML
        console.log(birinchiSon);
        input.value = birinchiSon
        console.log(birinchiSon); 
    }else if(knopka.innerHTML == "="){
        let result = eval(birinchiSon)
        console.log(result);
        input.value = result
        
    }
}