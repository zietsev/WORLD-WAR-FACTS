// Quiz Function
function checkAnswer(selectedYear) {
    let result = document.getElementById("result");
    result.textContent = selectedYear === 1939 ? "✅ Correct!" : "❌ Wrong!";
}

// Leader Info Function
function showLeaderInfo(name) {
    let info = {
        "churchill": "Winston Churchill led Britain during WWII.",
        "hitler": "Adolf Hitler was the dictator of Nazi Germany."
    };
    document.getElementById("leader-info").innerText = info[name];
}

// Chart.js - Causes of WWI
new Chart(document.getElementById("ww1Chart"), {
    type: 'pie',
    data: {
        labels: ["Alliances", "Nationalism", "Assassination"],
        datasets: [{
            data: [40, 30, 30],
            backgroundColor: ["#c00", "#900", "#600"]
        }]
    }
});
