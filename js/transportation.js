import { Table } from "./generate-table.js";

const table = new Table();

class TransportationProblem {

    constructor() {
        table.removeDummy();

        this.transportationMatrix = null;
        this.errorMsgPlace = document.getElementById("error-message");
        this.balanceCheckBox = document.getElementById("balanceCheckBox");
        this.showBalancing = this.balanceCheckBox.checked;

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
        this.errorMsgPlace.textContent = "";
        if (this.showBalancing && !this.isBalanced()) {
            this.errorMsgPlace.textContent = "The problem is unbalanced (TODO: add dummy col btn)";

            if (this.suppliesSum > this.demandsSum) {
                // add col
                table.addBodyColumn({
                    boxInputVal: 0,
                    demandVal: this.suppliesSum - this.demandsSum,
                    headerName: `D${this.cols + 1}`,
                    isDummy: true,
                });
            } else if (this.suppliesSum < this.demandsSum) {
                // add row
                table.addBodyRow({
                    boxInputVal: 0,
                    supplyVal: this.demandsSum - this.suppliesSum,
                    headerName: `S${this.rows + 1}`,
                    isDummy: true,
                });
            }
            this.sync();
        }
        this.splitCostCellsArray();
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

        this.transportationMatrix = math.matrix(rows);
        console.log(this.transportationMatrix);
    }
}

document.getElementById("northWestBtn").addEventListener("click", () => {
    const problem = new TransportationProblem();
    problem.northWest();
});
