const pressao = document.getElementById("pressao");

const loading = document.getElementById("loading");

const erro = document.getElementById("erro");

const barraPressao = document.getElementById("barraPressao");

const statusBadge = document.getElementById("statusBadge");



async function monitorarPressao(){


    // Fase 1 - Preparação

    loading.classList.remove("d-none");

    erro.classList.add("d-none");

    pressao.style.opacity = "0.5";



    try{


        // Fase 2 - Requisição

        const resposta = await fetch(
        "https://jsonplaceholder.typicode.com/todos/1"
        );



        // Fase 3 - Validação

        if(!resposta.ok){

            throw new Error(
            "Erro no servidor: " + resposta.status
            );

        }



        // Fase 4 - Processamento

        const dados = await resposta.json();


        let valorPressao = dados.id * 25;



        // Limite visual

        if(valorPressao > 100){

            valorPressao = 100;

        }



        // Fase 5 - Interface

        pressao.innerHTML =
        valorPressao.toFixed(1)+" BAR";


        barraPressao.style.width =
        valorPressao+"%";



        if(valorPressao >= 70){

            barraPressao.className =
            "progress-bar bg-danger";

        }

        else{

            barraPressao.className =
            "progress-bar bg-success";

        }



        statusBadge.innerHTML="ONLINE";

        statusBadge.className=
        "badge bg-success";



        pressao.classList.remove("offline");



    }



    catch(error){


        // Fase 6 - Erro


        pressao.innerHTML="OFFLINE";

        pressao.classList.add("offline");


        erro.innerHTML=
        "⚠️ Falha de comunicação: "
        +error.message;


        erro.classList.remove("d-none");



        statusBadge.innerHTML="OFFLINE";

        statusBadge.className=
        "badge bg-danger";


        barraPressao.style.width="0%";

        barraPressao.className=
        "progress-bar bg-danger";


    }



    finally{


        // Fase 7 - Finalização

        loading.classList.add("d-none");

        pressao.style.opacity="1";


    }


}