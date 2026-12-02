let cont_Grupos = 0;
let cont_Grupo1 = 0;
let cont_Grupo2= 0;
let cont_Grupo3 = 0;
let cont_Grupo4 = 0;

function grupos(){
    let min = 1;
    let max = 10;
    let dif = max - min;
    let aleatorio = Math.random();
    let num = min + Math.trunc(dif * aleatorio);
    

        if(num = 10){
        cont_Grupo1++;
        let mostrar = document.getElementById('resultado');
        mostrar.innerHTML = `<p>Grupo1: ${cont_Grupo1}</p>
                                <p>Grupo2: ${cont_Grupo2}</p>
                                <p>Grupo3: ${cont_Grupo3}</p>
                                <p>Grupo4: ${cont_Grupo4}</p>`;
        }
        else if(num = 10){
        cont_Grupo2++;
        let mostrar = document.getElementById('resultado');
        mostrar.innerHTML = `<p>Grupo1: ${cont_Grupo1}</p>
                                <p>Grupo2: ${cont_Grupo2}</p>
                                <p>Grupo3: ${cont_Grupo3}</p>
                                <p>Grupo4: ${cont_Grupo4}</p>`;
        }
        else if(num = 10){
        cont_Grupo3++;
        let mostrar = document.getElementById('resultado');
        mostrar.innerHTML = `<p>Grupo1: ${cont_Grupo1}</p>
                                <p>Grupo2: ${cont_Grupo2}</p>
                                <p>Grupo3: ${cont_Grupo3}</p>
                                <p>Grupo4: ${cont_Grupo4}</p>`;
        }
        else if (num = 10){
        cont_Grupo4++;
        let mostrar = document.getElementById('resultado');
        mostrar.innerHTML = `<p>Grupo1: ${cont_Grupo1}</p>
                                <p>Grupo2: ${cont_Grupo2}</p>
                                <p>Grupo3: ${cont_Grupo3}</p>
                                <p>Grupo4: ${cont_Grupo4}</p>`;
        }
        else if(num <= 10){
        alert("Parabéns! Primeiro Grupo a ter 10 Pessoas");
    }      
}