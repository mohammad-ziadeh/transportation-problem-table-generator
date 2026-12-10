const number_of_rows_input = document.getElementById("rows");
const number_of_columns_input = document.getElementById("cols");
const table = document.getElementById("table");

function createTableInput() {
    const input = document.createElement("input");
    input.min = 0;
    input.classList.add("table-input");
    input.type = "number";
    return input;
}

function createMatrix() {
    table.innerHTML = "";
    document.getElementById("usage-note").hidden = false;

    const rows = Number(number_of_rows_input.value);
    const cols = Number(number_of_columns_input.value);

    const headerRow = table.insertRow(-1);

    const topLeftCell = document.createElement("th");
    topLeftCell.classList.add("header-cells");
    headerRow.appendChild(topLeftCell);

    for (let h = 0; h < cols; h++) {
        const headerElementCell = document.createElement("th");
        headerElementCell.classList.add("header-cells");
        headerElementCell.textContent = `D${h + 1}`;
        headerRow.appendChild(headerElementCell);
    }

    const supplyHeadCell = document.createElement("th");
    supplyHeadCell.textContent = "Supply";
    supplyHeadCell.classList.add("header-cells");
    headerRow.appendChild(supplyHeadCell);

    for (let r = 0; r < rows; r++) {
        const bodyRow = table.insertRow(-1);

        const rowHeadCell = document.createElement("th");
        rowHeadCell.classList.add("header-cells");
        rowHeadCell.textContent = `S${r + 1}`;
        bodyRow.appendChild(rowHeadCell);

        for (let b = 0; b < cols; b++) {
            const bodyCell = bodyRow.insertCell(-1);
            bodyCell.classList.add("body-cells");

            const innerCellBox = document.createElement("div");
            innerCellBox.classList.add("in-cell-box");

            const cellBodyInput = createTableInput();
            innerCellBox.appendChild(cellBodyInput);

            bodyCell.appendChild(innerCellBox);

            bodyCell.addEventListener("click", () => {
                cellBodyInput.focus();
            });
        }

        const supplyBodyCell = bodyRow.insertCell(-1);
        supplyBodyCell.classList.add("body-cells");

        const supplyBodyCellInput = createTableInput();

        supplyBodyCell.appendChild(supplyBodyCellInput);

        supplyBodyCell.addEventListener("click", () => {
            supplyBodyCellInput.focus();
        });
    }

    const demandRow = table.insertRow(-1);

    const demandHeadCell = document.createElement("th");
    demandHeadCell.textContent = "Demand";
    demandHeadCell.classList.add("header-cells");
    demandRow.appendChild(demandHeadCell);

    for (let b = 0; b < cols; b++) {
        const demandBodyCell = demandRow.insertCell(-1);
        demandBodyCell.classList.add("demand-bottom-cells");

        const demandBodyCellInput = createTableInput();
        demandBodyCell.appendChild(demandBodyCellInput);

        demandBodyCell.addEventListener("click", () => {
            demandBodyCellInput.focus();
        });
    }

    const bottomRightCell = demandRow.insertCell(-1);
    bottomRightCell.classList.add("demand-bottom-cells");

    const bottomRightCellInput = createTableInput();
    bottomRightCell.appendChild(bottomRightCellInput);

    bottomRightCell.addEventListener("click", () => {
        bottomRightCellInput.focus();
    });
}
