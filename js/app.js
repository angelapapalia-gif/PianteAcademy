document.addEventListener("DOMContentLoaded", init);

function init(){

    console.log("Piante Academy avviata");

    document
        .getElementById("btnStudente")
        .addEventListener("click", apriStudente);

    document
        .getElementById("btnDocente")
        .addEventListener("click", apriDocente);

}

function apriStudente(){

    document.getElementById("app").innerHTML=`

        <h1>👩‍🎓 Dashboard Studente</h1>

        <p>Benvenuto nella tua area.</p>

    `;

}

function apriDocente(){

    document.getElementById("app").innerHTML=`

        <h1>👨‍🏫 Dashboard Docente</h1>

        <p>Benvenuto docente.</p>

    `;

}