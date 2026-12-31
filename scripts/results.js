const tableBody = document.querySelector("table tbody");

// Colunas da tabela, pela mesma ordem do cabecalho em results.html
const columns = [
    "age", "gender", "internetUsage",
    "browser1", "browser2", "browser3",
    "knowsImageSites", "imageSiteResponse",
    "task1", "task2", "task3", "task4", "comparison",
    "susResponses", "susScore",
    "slider1", "slider2", "slider3", "slider4"
];


function loadLocalStorageData() {
    const responses = readResponses(localStorage);

    tableBody.innerHTML = "";

    responses.forEach((response, index) => {
        const row = document.createElement("tr");
        const id = document.createElement("th");

        id.scope = "row";
        id.textContent = index + 1;
        row.appendChild(id);

        columns.forEach((column) => {
            const cell = document.createElement("td");
            // textContent em vez de innerHTML: as respostas sao texto escrito pelo utilizador
            cell.textContent = response[column] ?? "N/A";
            row.appendChild(cell);
        });

        tableBody.appendChild(row);
    });

    return responses;
}


function showSummary(responses) {
    const average = averageSus(responses);

    document.getElementById("totalResponses").textContent = responses.length;
    document.getElementById("averageSus").textContent = average === null ? "-" : average.toFixed(1);
    document.getElementById("noResponses").hidden = responses.length > 0;
    document.getElementById("resultsContent").hidden = responses.length === 0;
}


function createDoughnutChart(responses) {
    const total = countBy(responses, "gender");

    new Chart(document.getElementById("myChart"), {
        type: "doughnut",
        data: {
            labels: Object.keys(total),
            datasets: [{
                label: "Distribuição por género",
                data: Object.values(total),
                backgroundColor: ["#FF6384", "#36A2EB", "#FFCE56", "#4BC0C0"],
            }],
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { position: "top" },
                title: { display: true, text: "Distribuição de género no questionário" }
            }
        },
    });
}


function createSusResponsesChart(responses) {
    new Chart(document.getElementById("myChart2"), {
        type: "bar",
        data: {
            labels: responses.map((response, index) => `User ${index + 1}`),
            datasets: [{
                label: "SUS score",
                data: responses.map((response) => response.susScore),
                backgroundColor: "#36A2EB",
            }],
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                title: { display: true, text: "System Usability Scale (0 a 100) por utilizador" }
            },
            scales: {
                y: { min: 0, max: 100, title: { display: true, text: "SUS score" } }
            }
        },
    });
}


const responses = loadLocalStorageData();

showSummary(responses);

// Os graficos esperam pelo Chart.js (CDN), mas a tabela aparece logo
window.addEventListener("load", function () {
    if (responses.length > 0 && typeof Chart !== "undefined") {
        createDoughnutChart(responses);
        createSusResponsesChart(responses);
    }
});
