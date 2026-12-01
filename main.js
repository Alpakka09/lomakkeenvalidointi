const lomake = document.getElementById("rekisterointilomake")

lomake.addEventListener("submit", function(event) {
    event.preventDefault();


    const kayttajaidvirhe = document.getElementById("kayttajavirhe");
    const Salasanavirhe = document.getElementById("Salasanavirhe");
    const nameVirhe = document.getElementById("nameVirhe");
    const OSOITEvirhe = document.getElementById("OSOITEvirhe");
    const maaVirhe = document.getElementById("maaVirhe")
    const numeroVirhe = document.getElementById("numeroVirhe")
    

    const kayttajaid = document.getElementById("kayttajaid").value.trim();
    const Salasana = document.getElementById("Salasana").value.trim();
    const name = document.getElementById("name").value.trim();
    const OSOITE = document.getElementById("OSOITE").value.trim();
    const maa = document.getElementById("maa").value.trim();
    const numero = document.getElementById("numero").value.trim();
    const sahkoposti = document.getElementById("sahkoposti").value.trim();
    const MIES = document.getElementById("MIES").checked
    const NAINEN = document.getElementById("NAINEN").checked
    const suomi = document.getElementById("suomi").checked
    const muukieli = document.getElementById("muukieli").checked

    if (kayttajaid === "") {
        kayttajaidvirhe.textContent = "Käyttäjä ID ei voi olla tyhjä!";
    
    } else if (kayttajaid.length < 6){ 
        kayttajaidvirhe.textContent = "Vähintään 6 merkkiä";
    } else {
        kayttajaidvirhe.textContent = "";
    }

    if (Salasana === "") {
        Salasanavirhe.textContent = "Käyttäjä ID ei voi olla tyhjä!";
    
    } else if (Salasana.length < 6){ 
        Salasanavirhe.textContent = "Vähintään 6 merkkiä";
    } else {
        Salasanavirhe.textContent = "";
    }

    if (name === ""){
        nameVirhe.textContent = "Nimi ei voi olla tyhjä";
    } else {
        nameVirhe.textContent = "";
    }

    if (OSOITE === "") {
        OSOITEvirhe.textContent = "Osoite ei voi olla tyhjä";
    } else {
        OSOITEvirhe.textcontent = "";
    }





});