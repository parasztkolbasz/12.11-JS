"use strict";

const tanulok = [
  { nev: "Kovács Péter", evfolyam: 9, osztaly: "A", eletkor: 14, atlag: 4.2 },
  { nev: "Nagy Anna", evfolyam: 10, osztaly: "B", eletkor: 15, atlag: 4.8 },
  { nev: "Szabó Gábor", evfolyam: 11, osztaly: "C", eletkor: 17, atlag: 3.5 },
  { nev: "Tóth Eszter", evfolyam: 12, osztaly: "D", eletkor: 18, atlag: 4.9 },
  { nev: "Horváth Balázs", evfolyam: 13, osztaly: "E", eletkor: 19, atlag: 3.1 },
  { nev: "Varga Júlia", evfolyam: 9, osztaly: "F", eletkor: 15, atlag: 4.5 },
  { nev: "Kiss Dániel", evfolyam: 10, osztaly: "A", eletkor: 16, atlag: 2.8 },
  { nev: "Molnár Zsófia", evfolyam: 11, osztaly: "B", eletkor: 16, atlag: 4.7 },
  { nev: "Németh Bence", evfolyam: 12, osztaly: "C", eletkor: 18, atlag: 3.9 },
  { nev: "Farkas Réka", evfolyam: 13, osztaly: "D", eletkor: 20, atlag: 4.4 },
  { nev: "Balogh Tamás", evfolyam: 9, osztaly: "E", eletkor: 14, atlag: 3.3 },
  { nev: "Papp Laura", evfolyam: 10, osztaly: "F", eletkor: 15, atlag: 5.0 },
  { nev: "Takács Máté", evfolyam: 11, osztaly: "A", eletkor: 17, atlag: 3.7 },
  { nev: "Juhász Viktória", evfolyam: 12, osztaly: "B", eletkor: 18, atlag: 4.1 },
  { nev: "Lakatos Ádám", evfolyam: 13, osztaly: "C", eletkor: 19, atlag: 2.5 },
  { nev: "Mészáros Dóra", evfolyam: 9, osztaly: "D", eletkor: 14, atlag: 4.6 },
  { nev: "Oláh Kristóf", evfolyam: 10, osztaly: "E", eletkor: 16, atlag: 3.8 },
  { nev: "Simon Boglárka", evfolyam: 11, osztaly: "F", eletkor: 17, atlag: 4.3 },
  { nev: "Rácz Levente", evfolyam: 12, osztaly: "A", eletkor: 18, atlag: 3.2 },
  { nev: "Fekete Petra", evfolyam: 13, osztaly: "B", eletkor: 20, atlag: 4.9 },
  { nev: "Szilágyi Márk", evfolyam: 9, osztaly: "C", eletkor: 15, atlag: 3.6 },
  { nev: "Török Noémi", evfolyam: 10, osztaly: "D", eletkor: 15, atlag: 4.2 },
  { nev: "Fehér Dominik", evfolyam: 11, osztaly: "E", eletkor: 16, atlag: 2.9 },
  { nev: "Balázs Vivien", evfolyam: 12, osztaly: "F", eletkor: 18, atlag: 4.7 },
  { nev: "Gál Patrik", evfolyam: 13, osztaly: "A", eletkor: 19, atlag: 3.4 },
  { nev: "Kis Fanni", evfolyam: 9, osztaly: "B", eletkor: 14, atlag: 4.0 },
  { nev: "Szűcs Zoltán", evfolyam: 10, osztaly: "C", eletkor: 16, atlag: 3.1 },
  { nev: "Kocsis Gréta", evfolyam: 11, osztaly: "D", eletkor: 17, atlag: 4.8 },
  { nev: "Orsós Richárd", evfolyam: 12, osztaly: "E", eletkor: 18, atlag: 2.7 },
  { nev: "Pintér Emese", evfolyam: 13, osztaly: "F", eletkor: 20, atlag: 4.5 },
  { nev: "Fodor Milán", evfolyam: 9, osztaly: "A", eletkor: 14, atlag: 3.9 },
  { nev: "Szalai Lili", evfolyam: 10, osztaly: "B", eletkor: 15, atlag: 4.4 },
  { nev: "Sipos Kevin", evfolyam: 11, osztaly: "C", eletkor: 17, atlag: 3.0 },
  { nev: "Magyar Bianka", evfolyam: 12, osztaly: "D", eletkor: 18, atlag: 4.6 },
  { nev: "Lukács Attila", evfolyam: 13, osztaly: "E", eletkor: 19, atlag: 3.5 },
  { nev: "Gulyás Kitti", evfolyam: 9, osztaly: "F", eletkor: 15, atlag: 4.1 },
  { nev: "Biró Norbert", evfolyam: 10, osztaly: "A", eletkor: 16, atlag: 2.6 },
  { nev: "Király Dorina", evfolyam: 11, osztaly: "B", eletkor: 16, atlag: 4.9 },
  { nev: "László Marcell", evfolyam: 12, osztaly: "C", eletkor: 18, atlag: 3.8 },
  { nev: "Jakab Sára", evfolyam: 13, osztaly: "D", eletkor: 20, atlag: 4.3 },
  { nev: "Bogdán Zsombor", evfolyam: 9, osztaly: "E", eletkor: 14, atlag: 3.2 },
  { nev: "Katona Luca", evfolyam: 10, osztaly: "F", eletkor: 15, atlag: 4.7 },
  { nev: "Váradi Barnabás", evfolyam: 11, osztaly: "A", eletkor: 17, atlag: 3.6 },
  { nev: "Boros Hanna", evfolyam: 12, osztaly: "B", eletkor: 18, atlag: 4.0 },
  { nev: "Fazekas Noel", evfolyam: 13, osztaly: "C", eletkor: 19, atlag: 2.9 },
  { nev: "Kelemen Enikő", evfolyam: 9, osztaly: "D", eletkor: 14, atlag: 4.8 },
  { nev: "Antal Olivér", evfolyam: 10, osztaly: "E", eletkor: 16, atlag: 3.4 },
  { nev: "Somogyi Nikolett", evfolyam: 11, osztaly: "F", eletkor: 17, atlag: 4.2 },
  { nev: "Orosz Roland", evfolyam: 12, osztaly: "A", eletkor: 18, atlag: 3.7 },
  { nev: "Vincze Jázmin", evfolyam: 13, osztaly: "B", eletkor: 20, atlag: 4.5 }
];

const evfolyamSzuro = document.getElementById("evfolyam-szuro");
const osztalySzuro = document.getElementById("osztaly-szuro");
const eletkorTol = document.getElementById("eletkor-tol");
const eletkorIg = document.getElementById("eletkor-ig");
const tolErtek = document.getElementById("tol-ertek");
const igErtek = document.getElementById("ig-ertek");
const alaphelyzetGomb = document.getElementById("alaphelyzet-gomb");
const statisztika = document.getElementById("statisztika");
const tanulokTorzs = document.getElementById("tanulok-torzs");

const renderTable = (lista) => {
    tanulokTorzs.innerHTML = "";

    lista.forEach((tanulo) => {
        const sor = document.createElement("tr");
        sor.innerHTML = `
            <td>${tanulo.nev}</td>
            <td>${tanulo.evfolyam}</td>
            <td>${tanulo.osztaly}</td>
            <td>${tanulo.eletkor}</td>
            <td>${tanulo.atlag.toFixed(1)}</td>
        `;
        tanulokTorzs.appendChild(sor);
    });

    statisztika.textContent = `Megjelenített tanulók: ${lista.length} fő`;
};

const szures = () => {
    let minKor = Number(eletkorTol.value);
    let maxKor = Number(eletkorIg.value);

    // Ha a "tól" nagyobb mint az "ig", összehangoljuk őket
    if (minKor > maxKor) {
        if (document.activeElement === eletkorTol) {
            maxKor = minKor;
            eletkorIg.value = maxKor;
        } else {
            minKor = maxKor;
            eletkorTol.value = minKor;
        }
    }

    tolErtek.textContent = minKor;
    igErtek.textContent = maxKor;

    const valasztottEvfolyam = evfolyamSzuro.value;
    const valasztottOsztaly = osztalySzuro.value;

    const szurtLista = tanulok.filter((tanulo) => {
        const joEvfolyam = valasztottEvfolyam === "mind" || tanulo.evfolyam === Number(valasztottEvfolyam);
        const joOsztaly = valasztottOsztaly === "mind" || tanulo.osztaly === valasztottOsztaly;
        const joKor = tanulo.eletkor >= minKor && tanulo.eletkor <= maxKor;
        return joEvfolyam && joOsztaly && joKor;
    });

    renderTable(szurtLista);
};

evfolyamSzuro.addEventListener("change", szures);
osztalySzuro.addEventListener("change", szures);
eletkorTol.addEventListener("input", szures);
eletkorIg.addEventListener("input", szures);

alaphelyzetGomb.addEventListener("click", () => {
    evfolyamSzuro.value = "mind";
    osztalySzuro.value = "mind";
    eletkorTol.value = 14;
    eletkorIg.value = 20;
    szures();
});

renderTable(tanulok);