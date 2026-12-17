import { Table } from "./generate-table.js";

const table = new Table();

class TransportationProblem {

    constructor() {
        table.removeDummy();

        this.transportationMatrix = null;
        this.errorMsgPlace = document.getElementById("error-message");
        this.balanceCheckBox = document.getElementById("balanceCheckBox");
        this.showBalancing = this.balanceCheckBox.checked;

        this.totalDiv = document.getElementById("totalSum");
        this.fullCellsDiv = document.getElementById("fullCells");

        this.addDummyRow = false;
        this.addDummyCol = false;

        this.sync();
    }

    // syncing the data from DOM on request
    sync() {
        const supply = [...document.querySelectorAll(".supply-cells input")];
        const demand = [...document.querySelectorAll(".demand-cells input")];
        const bodyCell = [...document.querySelectorAll(".in-cell-box input")];

        this.rows = table.rows;
        this.cols = table.cols;

        this.supplies = supply.map((input) => Number(input.value));
        this.demands = demand.map((input) => Number(input.value));
        this.bodyCells = bodyCell.map((input) => Number(input.value));

        this.suppliesSum = this.supplies.reduce((t, c) => t + c, 0);
        this.demandsSum = this.demands.reduce((t, c) => t + c, 0);
    }

    // # north west method //
    northWest() {
        const matrix = this.balanceMatrix();
        const fullCells = [];
        let fullCellsSum = 0;

        // Track original row and column indexes
        const rowIndices = matrix.map((_, idx) => idx);
        const colIndices = matrix[0]?.map((_, idx) => idx) ?? [];

        while (matrix.length > 0 && matrix[0].length > 0) {
            const cellCost = matrix[0][0];
            const supVal = this.supplies[0];
            const demVal = this.demands[0];
            const row = rowIndices[0];
            const col = colIndices[0];

            if (supVal < demVal) {
                // if supply is less than demands then 
                // add the cell that we are currently on and its sup value and its cords on the matrix
                fullCells.push({ row, col, cost: cellCost, allocated: supVal });
                // remove from the supply facing demand the value of supply
                this.demands[0] -= supVal;
                // remove the supply row 
                matrix.splice(0, 1);
                // remove the supply value
                this.supplies.splice(0, 1);
                // remove the row from the row tracker
                rowIndices.splice(0, 1);
            } else {
                fullCells.push({ row, col, cost: cellCost, allocated: demVal });
                this.supplies[0] -= demVal;
                matrix.forEach(rowArr => rowArr.splice(0, 1));
                this.demands.splice(0, 1);
                colIndices.splice(0, 1);
            }
        }


        // making them ready for html display
        const listItems = [];

        for (const cell of fullCells) {
            fullCellsSum += cell.cost * cell.allocated;
            listItems.push(
                `<li>(${cell.row}, ${cell.col}) — Cost: ${cell.cost} &times; Allocated: ${cell.allocated}</li>`
            );
        }

        this.totalDiv.textContent = fullCellsSum;
        this.fullCellsDiv.innerHTML = `<ul>${listItems.join("")}</ul>`;

        console.log(fullCells);
    }

    balanceMatrix() {
        this.errorMsgPlace.textContent = "";
        if (!this.isBalanced()) {
            this.errorMsgPlace.textContent = "The problem is unbalanced (TODO: add dummy col btn)";

            if (this.suppliesSum > this.demandsSum) {
                // add col
                if (this.showBalancing) {
                    table.addBodyColumn({
                        boxInputVal: 0,
                        demandVal: this.suppliesSum - this.demandsSum,
                        headerName: `D${this.cols + 1}`,
                        isDummy: true,
                    });
                    this.sync();
                } else {
                    // if no to show balancing then add the dummy in the matrix and supplies/demands
                    this.demands.push(this.suppliesSum - this.demandsSum);
                    this.addDummyCol = true;
                }

            } else if (this.suppliesSum < this.demandsSum) {
                // add row
                if (this.showBalancing) {
                    table.addBodyRow({
                        boxInputVal: 0,
                        supplyVal: this.demandsSum - this.suppliesSum,
                        headerName: `S${this.rows + 1}`,
                        isDummy: true,
                    });
                    this.sync();
                } else {
                    // if no to show balancing then add the dummy in the matrix and supplies/demands
                    this.supplies.push(this.demandsSum - this.suppliesSum);
                    this.addDummyRow = true;
                }
            }

            console.log(this.supplies);
            console.log(this.demands);
        }
        return this.splitCostCellsArray();
    }

    isBalanced() {
        return this.suppliesSum === this.demandsSum;
    }

    splitCostCellsArray() {
        const cols = this.cols;
        if (!cols || cols <= 0) return [];

        const rows = [];
        for (let i = 0; i < this.bodyCells.length; i += cols) {
            rows.push(this.bodyCells.slice(i, i + cols));
        }
        // if it is unbalanced but dont want to add anything to the table add them under the hood
        if (this.addDummyRow) {
            // add row of zeros to rows
            const dummyRow = [];
            for (let i = 0; i < this.cols; i++) {
                dummyRow.push(0);
            }
            rows.push(dummyRow);
        }
        if (this.addDummyCol) {
            // add column of zeros by adding zero at the end of each row
            rows.forEach(arr => {
                arr.push(0);
            });
        }


        this.transportationMatrix = rows;
        console.log(this.transportationMatrix);
        return this.transportationMatrix;
    }
}

document.getElementById("northWestBtn").addEventListener("click", () => {
    const problem = new TransportationProblem();
    problem.northWest();
});
