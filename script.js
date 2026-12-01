let Grupo1 = 0;
let Grupo2 = 0;
let Grupo3 = 0;
let Grupo4 = 0;

function grupos(){
    let min = 1;
    let max = 10;
    let dif = max - min;
    let aleatorio = Math.random();
    let num = min + Math.trunc(dif * aleatorio);

        if(num > 10){
        Grupo1++;
        let mostrar = document.getElementById('resultado');
        mostrar.innerHTML = `<p>Grupo1: ${Grupo1}</p>`;
        }
        else if (num > 10){
        Grupo2++;
        let mostrar = document.getElementById('resultado');
        mostrar.innerHTML = `<p>Grupo2: ${Grupo2}</p>`;
        }
        else if(num > 10){
        Grupo3++;
        let mostrar = document.getElementById('resultado');
        mostrar.innerHTML = `<p>Grupo3: ${Grupo3}</p>`;
        }
        else if(num > 10){
        Grupo4++;
        let mostrar = document.getElementById('resultado');
        mostrar.innerHTML = `<p>Grupo4: ${Grupo4}</p>`;
        }
         if(num == 10){
        alert("Parabéns! Primeiro Grupo a ter 10 Pessoas");
    }
} 