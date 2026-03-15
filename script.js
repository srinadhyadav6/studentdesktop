const studentData = [
    { id: "S3000", name: "James Lopez", grade: "G9", class: "D", subject: "Math", type: "Quiz", date: "2-Jun-25", score: 54, maxScore: 100, attendance: 92, homework: 88, scorePercent: 54 },
    { id: "S3001", name: "Ella Garcia", grade: "G8", class: "A", subject: "Math", type: "Midterm", date: "25-Jun-25", score: 64, maxScore: 100, attendance: 66, homework: 94, scorePercent: 64 },
    { id: "S3002", name: "Benjamin Jackson", grade: "G7", class: "C", subject: "Science", type: "Assignment", date: "14-Mar-25", score: 69, maxScore: 100, attendance: 99, homework: 95, scorePercent: 69 },
    { id: "S3003", name: "David Garcia", grade: "G7", class: "A", subject: "Math", type: "Midterm", date: "23-May-25", score: 53, maxScore: 100, attendance: 69, homework: 85, scorePercent: 53 },
    { id: "S3004", name: "Ava Taylor", grade: "G9", class: "D", subject: "Science", type: "Final", date: "18-Feb-25", score: 46, maxScore: 100, attendance: 65, homework: 89, scorePercent: 46 },
    { id: "S3005", name: "Benjamin Brown", grade: "G6", class: "C", subject: "ICT", type: "Assignment", date: "1-May-25", score: 56, maxScore: 100, attendance: 76, homework: 86, scorePercent: 56 },
    { id: "S3006", name: "Liam Martinez", grade: "G10", class: "C", subject: "English", type: "Final", date: "29-Mar-25", score: 83, maxScore: 100, attendance: 100, homework: 82, scorePercent: 83 },
    { id: "S3007", name: "Oliver Wilson", grade: "G10", class: "C", subject: "English", type: "Quiz", date: "20-May-25", score: 59, maxScore: 100, attendance: 87, homework: 85, scorePercent: 59 },
    { id: "S3008", name: "Lucas Allen", grade: "G7", class: "D", subject: "English", type: "Quiz", date: "6-Feb-25", score: 75, maxScore: 100, attendance: 95, homework: 52, scorePercent: 75 },
    { id: "S3009", name: "Mia Young", grade: "G6", class: "B", subject: "Science", type: "Midterm", date: "2-Mar-25", score: 48, maxScore: 100, attendance: 75, homework: 58, scorePercent: 48 },
    { id: "S3010", name: "Elijah Wright", grade: "G7", class: "B", subject: "Science", type: "Midterm", date: "20-Jun-25", score: 77, maxScore: 100, attendance: 74, homework: 57, scorePercent: 77 },
    { id: "S3011", name: "Harper Martinez", grade: "G8", class: "B", subject: "Social Studies", type: "Assignment", date: "4-May-25", score: 87, maxScore: 100, attendance: 67, homework: 82, scorePercent: 87 },
    { id: "S3012", name: "Alexander Brown", grade: "G7", class: "D", subject: "ICT", type: "Quiz", date: "8-Feb-25", score: 96, maxScore: 100, attendance: 78, homework: 55, scorePercent: 96 },
    { id: "S3013", name: "Ethan Wright", grade: "G7", class: "C", subject: "Math", type: "Quiz", date: "4-Mar-25", score: 99, maxScore: 100, attendance: 80, homework: 90, scorePercent: 99 },
    { id: "S3014", name: "Grace Harris", grade: "G10", class: "B", subject: "Social Studies", type: "Assignment", date: "15-Feb-25", score: 61, maxScore: 100, attendance: 74, homework: 88, scorePercent: 61 },
    { id: "S3015", name: "James King", grade: "G10", class: "B", subject: "English", type: "Quiz", date: "29-Mar-25", score: 93, maxScore: 100, attendance: 93, homework: 53, scorePercent: 93 },
    { id: "S3016", name: "Noah Evans", grade: "G10", class: "B", subject: "Social Studies", type: "Final", date: "11-Jan-25", score: 92, maxScore: 100, attendance: 74, homework: 62, scorePercent: 92 },
    { id: "S3017", name: "Ethan Walker", grade: "G8", class: "A", subject: "ICT", type: "Assignment", date: "3-Mar-25", score: 92, maxScore: 100, attendance: 76, homework: 98, scorePercent: 92 },
];

function determinePerformance(score) {
    if (score >= 90) return { level: "Excellent", class: "status-excellent" };
    if (score >= 75) return { level: "Good", class: "status-good" };
    if (score >= 60) return { level: "Pass", class: "status-pass" };
    return { level: "Fail", class: "status-fail" };
}

function analyzeRisk(student) {
    const isLowScore = student.score < 60;
    const isLowAttendance = student.attendance < 80;
    const isLowHomework = student.homework < 70;
    
    return {
        lowScore: isLowScore,
        lowAttendance: isLowAttendance,
        lowHomework: isLowHomework,
        isAtRisk: isLowScore || isLowAttendance || isLowHomework
    };
}

let charts = {};

function initDashboard() {
    processData();
    setupFilters();
}

function processData(filteredData = studentData) {
    const totalStudents = filteredData.length;
    let totalScore = 0, totalAttendance = 0, totalHomework = 0;
    
    let performanceCounts = { "Excellent": 0, "Good": 0, "Pass": 0, "Fail": 0 };
    let atRiskStudents = [];
    
    let riskBySubject = { "Math": 0, "English": 0, "ICT": 0, "Social Studies": 0, "Science": 0 };
    let riskByReason = { score: 0, attendance: 0, homework: 0 };
    
    filteredData.forEach(s => {
        totalScore += s.score;
        totalAttendance += s.attendance;
        totalHomework += s.homework;
        
        performanceCounts[determinePerformance(s.score).level]++;
        
        const risk = analyzeRisk(s);
        s.riskObj = risk;
        
        if (risk.isAtRisk) {
            atRiskStudents.push(s);
            if (riskBySubject[s.subject] !== undefined) riskBySubject[s.subject]++;
            if (risk.lowScore) riskByReason.score++;
            if (risk.lowAttendance) riskByReason.attendance++;
            if (risk.lowHomework) riskByReason.homework++;
        }
    });

    // Overview Stats
    document.getElementById("valTotalStudents").innerText = totalStudents;
    document.getElementById("valAvgAttendance").innerText = totalStudents ? Math.round(totalAttendance / totalStudents) + "%" : "0%";
    document.getElementById("valAvgScore").innerText = totalStudents ? Math.round(totalScore / totalStudents) + "%" : "0%";
    document.getElementById("valAvgHomework").innerText = totalStudents ? Math.round(totalHomework / totalStudents) + "%" : "0%";
    
    // Risk Counters
    const riskRate = totalStudents ? Math.round((atRiskStudents.length / totalStudents) * 100) : 0;
    document.getElementById("valAtRiskRate").innerText = riskRate + "%";
    document.getElementById("valAtRiskCount").innerText = atRiskStudents.length;

    // Render Table
    renderTable(filteredData);
    
    // Render Top List
    renderTopRiskList(atRiskStudents);
    
    // Destroy existing charts to animate fresh
    Object.values(charts).forEach(c => c.destroy());
    
    drawPerformanceChart(performanceCounts);
    drawScoreOverTime(); // Mock data for now
    drawAtRiskGauge(riskRate);
    drawRiskBySubjectChart(riskBySubject);
    drawRiskByReasonChart(riskByReason);
}

function renderTable(data) {
    const tbody = document.getElementById("tableBody");
    tbody.innerHTML = "";
    
    data.forEach(s => {
        const perf = determinePerformance(s.score);
        const risk = s.riskObj || analyzeRisk(s);
        
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td class="text-left">${s.id}</td>
            <td class="text-left ${perf.class}">${s.name}</td>
            <td>${s.grade}</td>
            <td>${s.class}</td>
            <td>${s.subject}</td>
            <td>${s.type}</td>
            <td>${s.date}</td>
            <td>${s.score}</td>
            <td>${s.maxScore}</td>
            <td>${s.attendance}%</td>
            <td>${s.homework}%</td>
            <td>${s.scorePercent}%</td>
            <td class="${perf.class}">${perf.level}</td>
            <td class="${risk.lowScore ? 'risk-col' : ''}">${risk.lowScore ? 'Low Score' : ''}</td>
            <td class="${risk.lowAttendance ? 'risk-col' : ''}">${risk.lowAttendance ? 'Low Attendance' : ''}</td>
            <td class="${risk.lowHomework ? 'risk-col' : ''}">${risk.lowHomework ? 'Low Homework' : ''}</td>
            <td class="${risk.isAtRisk ? 'risk-col flag-yes' : ''}">${risk.isAtRisk ? 'Yes' : 'No'}</td>
        `;
        tbody.appendChild(tr);
    });
}

function renderTopRiskList(atRiskData) {
    const list = document.getElementById("topRiskList");
    list.innerHTML = "";
    
    // Sort by lowest score
    const sorted = [...atRiskData].sort((a, b) => a.score - b.score).slice(0, 10);
    
    sorted.forEach((s, idx) => {
        list.innerHTML += `
            <li>
                <span class="risk-list-num">${idx + 1}</span>
                <span class="risk-list-name">${s.name}</span>
                <span class="risk-list-score">${s.score}</span>
            </li>
        `;
    });
}

// Charts
Chart.defaults.font.family = "'Inter', sans-serif";
Chart.defaults.color = "#6b7280";
Chart.defaults.plugins.tooltip.backgroundColor = "rgba(79, 70, 229, 0.9)"; // Indigo tooltip

function drawPerformanceChart(counts) {
    const ctx = document.getElementById("performanceLevelChart").getContext("2d");
    
    // Custom legend
    document.getElementById("performanceLegend").innerHTML = `
        <div class="legend-item"><div class="legend-color" style="background:#10b981;"></div>Excellent ${counts.Excellent}</div>
        <div class="legend-item"><div class="legend-color" style="background:#facc15;"></div>Pass ${counts.Pass}</div>
        <div class="legend-item"><div class="legend-color" style="background:#10b981;"></div>Good ${counts.Good}</div>
        <div class="legend-item"><div class="legend-color" style="background:#ef4444;"></div>Fail ${counts.Fail}</div>
    `;

    // Calculate total layout width count
    const total = counts.Excellent + counts.Good + counts.Pass + counts.Fail || 1;
    
    charts.performance = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Student Count'],
            datasets: [
                { label: 'Excellent', data: [counts.Excellent], backgroundColor: '#10b981', barThickness: 15 },
                { label: 'Good', data: [counts.Good], backgroundColor: '#10b981', barThickness: 15 },
                { label: 'Pass', data: [counts.Pass], backgroundColor: '#facc15', barThickness: 15 },
                { label: 'Fail', data: [counts.Fail], backgroundColor: '#ef4444', barThickness: 15 }
            ]
        },
        options: {
            indexAxis: 'y', // Horizontal stacked bar
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                x: { stacked: true, display: false, max: total },
                y: { stacked: true, display: true, grid: {display: false}, border: {display: false} }
            },
            plugins: {
                legend: { display: false }
            }
        }
    });
}

function drawScoreOverTime() {
    const ctx = document.getElementById("scoreOverTimeChart").getContext("2d");
    charts.scoreTime = new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
            datasets: [{
                label: 'Avg Score',
                data: [75, 78, 65, 82, 90, 85],
                borderColor: '#4f46e5',
                backgroundColor: 'rgba(79, 70, 229, 0.1)',
                borderWidth: 2,
                tension: 0.4,
                fill: true,
                pointBackgroundColor: '#4f46e5'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
                y: { beginAtZero: true, max: 100, border: {display: false} },
                x: { grid: {display: false}, border: {display: false} }
            }
        }
    });
}

function drawAtRiskGauge(percent) {
    const ctx = document.getElementById("atRiskGaugeChart").getContext("2d");
    charts.riskGauge = new Chart(ctx, {
        type: 'doughnut',
        data: {
            datasets: [{
                data: [percent, 100 - percent],
                backgroundColor: ['#4f46e5', '#e5e7eb'],
                borderWidth: 0,
                cutout: '85%',
                circumference: 180,
                rotation: 270
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { tooltip: { enabled: false }, legend: { display: false } }
        }
    });
}

function drawRiskBySubjectChart(subs) {
    const ctx = document.getElementById("atRiskSubjectChart").getContext("2d");
    charts.riskSubject = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Social Studies', 'Math', 'ICT', 'English', 'Science'],
            datasets: [{
                data: [subs["Social Studies"], subs["Math"], subs["ICT"], subs["English"], subs["Science"]],
                backgroundColor: '#4f46e5',
                barThickness: 15
            }]
        },
        options: {
            indexAxis: 'y',
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
                x: { beginAtZero: true, border: {display: false} },
                y: { grid: {display: false}, border: {display: false} }
            }
        }
    });
}

function drawRiskByReasonChart(reasons) {
    const ctx = document.getElementById("atRiskReasonChart").getContext("2d");
    charts.riskReason = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Low Score', 'Low Attendance', 'Low Homework'],
            datasets: [{
                data: [reasons.score, reasons.attendance, reasons.homework],
                backgroundColor: '#4f46e5',
                barPercentage: 0.5,
                categoryPercentage: 0.8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
                y: { beginAtZero: true, border: {display: false} },
                x: { grid: {display: false}, border: {display: false} }
            }
        }
    });
}

function setupFilters() {
    let currentGrade = "All";
    let currentClass = "All";
    
    const filterData = () => {
        const d = studentData.filter(s => {
            return (currentGrade === "All" || s.grade === currentGrade) &&
                   (currentClass === "All" || s.class === currentClass);
        });
        processData(d);
    };

    document.querySelectorAll('#globalGradeFilter .filter-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('#globalGradeFilter .filter-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            currentGrade = e.target.getAttribute('data-val');
            filterData();
        });
    });

    document.querySelectorAll('#globalClassFilter .filter-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('#globalClassFilter .filter-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            currentClass = e.target.getAttribute('data-val');
            filterData();
        });
    });
}

document.addEventListener("DOMContentLoaded", initDashboard);
