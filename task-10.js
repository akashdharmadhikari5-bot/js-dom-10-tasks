const showBtn = document.getElementById("btnTask10");
const dashboard = document.getElementById("resultDashboard");
const summaryList = document.getElementById("dashboardSummary");

showBtn.addEventListener("click", () => {
  const names = [...document.querySelectorAll(".student-name")].map((el) =>
    el.textContent.trim()
  );
  const marks = [...document.querySelectorAll(".student-marks")].map((el) =>
    Number(el.textContent.trim())
  );

  const totalStudents = marks.length;
  const sum = marks.reduce((acc, val) => acc + val, 0);
  const average = (sum / totalStudents).toFixed(1);
  const highest = Math.max(...marks);
  const topper = names[marks.indexOf(highest)];

  summaryList.innerHTML = `
    <li>Total Students: ${totalStudents}</li>
    <li>Average Marks: ${average}</li>
    <li>Highest Marks: ${highest} (${topper})</li>
  `;

  dashboard.classList.remove("d-none");
});