let sortDirection = [true, true, true];

function sortTable(colIndex) {
    const table = document.getElementById("stockTable");
    const rows = Array.from(table.rows).filter(row =>
        row.querySelectorAll("td").length > 0
    );

    const asc = sortDirection[colIndex];

    rows.sort((a, b) => {
        let valA = a.cells[colIndex].innerText.replace(/,/g, "").trim();
        let valB = b.cells[colIndex].innerText.replace(/,/g, "").trim();

        if (colIndex === 0) {
            return asc
                ? valA.localeCompare(valB)
                : valB.localeCompare(valA);
        } else {
            return asc
                ? parseFloat(valA) - parseFloat(valB)
                : parseFloat(valB) - parseFloat(valA);
        }
    });

    // Append ONLY data rows (header untouched)
    rows.forEach(row => table.appendChild(row));

    sortDirection[colIndex] = !asc;
}

const burger = document.querySelector('.burger')
const nav = document.querySelector('nav')
const main = document.querySelector('main')

burger.addEventListener('click', () =>{
    nav.classList.toggle('open')
    burger.classList.toggle('open')
    main.classList.toggle('open')
})
