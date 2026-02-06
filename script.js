let lv = document.getElementsByName("equipo");
let eq = document.getElementsByName("nombreEquipo")[0]; //Selecciona el primer objeto que tenga ese texto en el atributo name
let colorEq = document.getElementsByName("colorEquipo")[0];
let scl = parseInt(document.getElementById("numLoc").textContent);
let scv = parseInt(document.getElementById("numVis").textContent);
let scsl = parseInt(document.getElementById("numSLoc").textContent);
let scsv = parseInt(document.getElementById("numSVis").textContent);
let contSets = 0; //Creación de un contador para que cuente los sets que llevan en total entre los dos
let tab = document.getElementsByTagName("tbody")[0];
function mostrarEquipo() {
    document.getElementsByTagName("form")[0].style.display = "block"; //Muestra el formulario
}
function configurarEquipo() {
    for (let i = 0; i < lv.length; i++) {
        if (lv[i].checked) {
            if (lv[i].value == "local") {
                document.getElementById("textLoc").textContent = eq.value;
                document.getElementById("textLoc").style.color = colorEq.value;
                document.getElementById("contadorLocal").style.backgroundColor = colorEq.value;
                document.getElementById("contadorSetLocal").style.backgroundColor = colorEq.value;
            }
            if (lv[i].value == "visitante") {
                document.getElementById("textVis").textContent = eq.value;
                document.getElementById("textVis").style.color = colorEq.value;
                document.getElementById("contadorVisitante").style.backgroundColor = colorEq.value;
                document.getElementById("contadorSetVisitante").style.backgroundColor = colorEq.value;
            }
        }
    }
    document.getElementsByTagName("form")[0].style.display = "none"; //Oculta el formulario
}
function sumContLocal() {
    scl = scl + 1;
    document.getElementById("numLoc").textContent = scl;
    if (scl == 5) {
        scsl = scsl + 1;
        document.getElementById("numSLoc").textContent = scsl;
        contSets++;
        scl = 0;
        document.getElementById("numLoc").textContent = scl;
        if (contSets == 3) {
            let tr = document.createElement("tr");
            tr.addEventListener("click", borrarFila);
            let td1 = document.createElement("td");
            td1.textContent = document.getElementById("textLoc").textContent;
            let td2 = document.createElement("td");
            td2.textContent = document.getElementById("textVis").textContent;
            let td3 = document.createElement("td3");
            td3.textContent = scsl + " - " + scsv;
            tr.appendChild(td1);
            tr.appendChild(td2);
            tr.appendChild(td3);
            tab.appendChild(tr);
            scl = 0;
            scv = 0;
            scsl = 0;
            scsv = 0;
            document.getElementById("numLoc").textContent = scl;
            document.getElementById("numVis").textContent = scv;
            document.getElementById("numSLoc").textContent = scsl;
            document.getElementById("numSVis").textContent = scsv;
            contSets = 0;
        }
    }

}
function sumContVisitante() {
    scv = scv + 1;
    document.getElementById("numVis").textContent = scv;
    if (scv == 5) {
        scsv = scsv + 1;
        document.getElementById("numSVis").textContent = scsv;
        contSets++;
        scv = 0;
        document.getElementById("numVis").textContent = scv;
        if (contSets == 3) {
            let tr = document.createElement("tr");
            tr.addEventListener("click", borrarFila);
            let td1 = document.createElement("td");
            td1.textContent = document.getElementById("textLoc").textContent;
            let td2 = document.createElement("td");
            td2.textContent = document.getElementById("textVis").textContent;
            let td3 = document.createElement("td3");
            td3.textContent = scsl + " - " + scsv;
            tr.appendChild(td1);
            tr.appendChild(td2);
            tr.appendChild(td3);
            tab.appendChild(tr);
            scl = 0;
            scv = 0;
            scsl = 0;
            scsv = 0;
            document.getElementById("numLoc").textContent = scl;
            document.getElementById("numVis").textContent = scv;
            document.getElementById("numSLoc").textContent = scsl;
            document.getElementById("numSVis").textContent = scsv;
            contSets = 0;
        }
    }
}
function borrarFila() {
    this.remove();
}
function borrarTodo() {
    tab.remove();
}