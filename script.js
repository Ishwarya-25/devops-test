const filter = document.getElementById("status-filter");
const rows = document.querySelectorAll("#service-table tr");

filter.addEventListener("change", () => {
    const selected = filter.value;

    rows.forEach(row => {
        const status = row.dataset.status;

        if (selected === "all" || status === selected) {
            row.style.display = "";
        } else {
            row.style.display = "none";
        }
    });
});

document
    .getElementById("incident-form")
    .addEventListener("submit", (e) => {
        e.preventDefault();

        const service = document.getElementById("service").value;
        const summary = document.getElementById("summary").value;

        alert(
            `Incident submitted!\n\nService: ${service}\nSummary: ${summary}`
        );

        e.target.reset();
    });

document
    .getElementById("report-btn")
    .addEventListener("click", () => {
        alert("Demo Report Generated Successfully!");
    });