const lomake = document.getElementById("rekisterointilomake")

lomake.addEventListener("submit", function(event) {
    event.preventDefault();

    const kayttajaid = document.getElementById("kayttajaid").value.trim();
    const Salasana = document.getElementById("Salasana").value.trim();
    const nimi = document.getElementById("name").value.trim();
    const osoite = document.getElementById("OSOITE").value.trim();
    const kotimaa = document.getElementById("maa").value.trim();
    const numero = document.getElementById("numero").value.trim();
    const Sahkoposti = document.getElementById("sahkoposti").value.trim();
    const spuoli1 = document.getElementById("MIES").value.trim();
    
});