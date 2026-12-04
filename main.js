const lomake = document.getElementById("rekisterointilomake")

lomake.addEventListener("submit", function(event) {
    event.preventDefault();
    console.log("lähetysnappia painettu!");


    const kayttajaidvirhe = document.getElementById("kayttajaidvirhe");
    const SalasanaVirhe = document.getElementById("SalasanaVirhe");
    const nameVirhe = document.getElementById("nameVirhe");
    const OSOITEvirhe = document.getElementById("OSOITEvirhe");
    const maaVirhe = document.getElementById("maaVirhe");
    const numeroVirhe = document.getElementById("numeroVirhe");
    const sahkopostiVirhe = document.getElementById("sahkopostiVirhe");
    const sukupuoliVirhe = document.getElementById("sukupuoliVirhe");
    const kieliVirhe = document.getElementById("kieliVirhe");
    


    const kayttajaid = document.getElementById("kayttajaid").value.trim();
    const Salasana = document.getElementById("Salasana").value.trim();
    const onNumero = /[0-9]/;
    const onIsoKirjain = /[A-ZÅÄÖ]/;
    const onErikoismerkki = /[!@£$€&%#]/;
    const name = document.getElementById("name").value.trim();
    const OSOITE = document.getElementById("OSOITE").value.trim();
    const maa = document.getElementById("maa").value.trim();
    const numero = document.getElementById("numero").value.trim();
    const postinumeroKaava = /^\d{5}$/;
    const sahkoposti = document.getElementById("sahkoposti").value.trim();
    const sahkopostiKaava = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const sukupuoli = document.querySelector(
        'input[name="sukupuoli"]:checked'
    );
    const kielisuomi = document.getElementById("kielisuomi");
    const kielimuu = document.getElementById("kielimuu").checked;

    if (kayttajaid === "") {
        kayttajaidvirhe.textContent = "Käyttäjä ID ei voi olla tyhjä!";
    
    } else if (kayttajaid.length < 6){ 
        kayttajaidvirhe.textContent = "Vähintään 6 merkkiä!";
    } else {
        kayttajaidvirhe.textContent = "";
    }

    if (Salasana === "") {
        SalasanaVirhe.textContent = "Salasana ei voi olla tyhjä!";
    } else if (Salasana.length < 6){ 
        SalasanaVirhe.textContent = "Salasanassa on oltava vähintään 6 merkkiä!";
    } else if (!onNumero.test(Salasana)) {
        SalasanaVirhe.textContent = "Salasanassa on oltava vähintään yksi numero!";
    } else if (!onIsoKirjain.test(Salasana)) {
        SalasanaVirhe.textContent = "Salasanassa on oltava vähintään yksi kirjain!";
    } else if (!onErikoismerkki.test(Salasana)) {
        SalasanaVirhe.textContent = "Lisää vähintään yksi erikoismerkki (!@£$€&%#)!";
    } else {
        SalasanaVirhe.textContent = "";
    }

    if (name === ""){
        nameVirhe.textContent = "Nimi ei voi olla tyhjä!";
    } else {
        nameVirhe.textContent = "";
    }

    if (OSOITE === "") {
        OSOITEvirhe.textContent = "Osoite ei voi olla tyhjä!";
    } else {
        OSOITEvirhe.textContent = "";
    }

    if (maa === "") {
        maaVirhe.textContent = "Valitse maa listasta!s";
    } else {
        maaVirhe.textContent  = "";
    }

    if (numero === "") {
        numeroVirhe.textContent = "Postinumero ei voi olla tyhjä!";
    } else if (!postinumeroKaava.test(numero)) {
        numeroVirhe.textContent = "Postinumerossa on oltava tasan 5 numeroa!";
    } else {
        numeroVirhe.textContent = "";
    }

    if (sahkoposti === "") {
        sahkopostiVirhe.textContent = "Sähköpostiosoite ei voi olla tyhjä!";
    } else if (!sahkopostiKaava.test(sahkoposti)) {
        sahkopostiVirhe.textContent = "Anna kelvollinen sähköpostiosoite!";
    } else {
        sahkopostiVirhe.textContent = ""
    }

    if (!sukupuoli){
        sukupuoliVirhe.textContent = "Valitse sukupuoli!";
    } else {
        sukupuoliVirhe.textContent = "";
    }

    if (!kielisuomi && !kielimuu){
        kieliVirhe.textContent = "Valitse yksi!";
    } else {
        kieliVirhe.textContent = "";
    }


});