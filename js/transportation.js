import { Table } from "./generate-table.js";

const table = new Table();

class TransportationProblem {

    constructor() {
        table.removeDummy();

        this.transportationMatrix = null;
        this.errorMsgPlace = document.getElementById("error-message");

        this.solutionCheckBox = document.getElementById("solutionCheckBox");
        this.balanceCheckBox = document.getElementById("balanceCheckBox");

        this.showSolution = this.solutionCheckBox.checked;
        this.showBalancing = this.balanceCheckBox.checked;

        this.totalDiv = document.getElementById("totalSum");
        this.fullCellsDiv = document.getElementById("fullCells");
        this.degeneracy = document.getElementById("degeneracy");

        this.addDummyRow = false;
        this.addDummyCol = false;

        this.sync();

    }

    // syncing the data from DOM on request
    sync() {
        const supply = [...document.querySelectorAll(".supply-cells input")];
        const demand = [...document.querySelectorAll(".demand-cells input")];
        const bodyCell = [...document.querySelectorAll(".in-cell-box input")];
        this.costCell = [...document.querySelectorAll(".cost-cells > input")];


        this.rows = table.rows;
        this.cols = table.cols;

        this.supplies = supply.map((input) => Number(input.value));
        this.demands = demand.map((input) => Number(input.value));
        this.bodyCells = bodyCell.map((input) => Number(input.value));


        this.suppliesSum = this.supplies.reduce((t, c) => t + c, 0);
        this.demandsSum = this.demands.reduce((t, c) => t + c, 0);
    }

    /**
     * ## north west method
     */
    northWest() {
        const matrix = this.balanceMatrix().map((row) => [...row]);
        const supplies = [...this.supplies];
        const demands = [...this.demands];
        const fullCells = [];

        // Tracker to know original row and column indexes
        const rowIndices = matrix.map((_, idx) => idx);
        const colIndices = matrix[0]?.map((_, idx) => idx) ?? [];

        while (matrix.length > 0 && matrix[0].length > 0) {
            const cellCost = matrix[0][0];
            const supVal = supplies[0];
            const demVal = demands[0];
            const row = rowIndices[0];
            const col = colIndices[0];


            const allocated = Math.min(supVal, demVal);

            fullCells.push({
                row: row + 1,
                col: col + 1,
                cost: cellCost,
                allocated: allocated,
            });

            supplies[0] -= allocated;
            demands[0] -= allocated;

            const removeRow = supplies[0] === 0;
            const removeCol = demands[0] === 0;

            if (removeRow) {
                matrix.splice(0, 1);
                supplies.splice(0, 1);
                rowIndices.splice(0, 1);
            }
            if (removeCol) {
                matrix.forEach(rowArr => rowArr.splice(0, 1));
                demands.splice(0, 1);
                colIndices.splice(0, 1);
            }
        }



        const isDegenerate = this.cols + this.rows - 1 !== fullCells.length;
        this.showResult({ fullCells: fullCells, isDegenerate: isDegenerate });
    }

    /**
     * ## least cost method
     */
    leastCost() {
        const matrix = this.balanceMatrix().map((row) => [...row]);
        const supplies = [...this.supplies];
        const demands = [...this.demands];

        const fullCells = [];

        const rowIndices = matrix.map((_, idx) => idx);
        const colIndices = matrix[0] ? matrix[0].map((_, idx) => idx) : [];

        while (matrix.length > 0 && matrix[0].length > 0) {
            let minVal = Infinity;
            let minSupIdx = -1;
            let minDemIdx = -1;

            for (let supIdx = 0; supIdx < matrix.length; supIdx++) {
                for (let demIdx = 0; demIdx < matrix[supIdx].length; demIdx++) {
                    const currentVal = matrix[supIdx][demIdx];
                    if (currentVal < minVal) {
                        minVal = currentVal;
                        minSupIdx = supIdx;
                        minDemIdx = demIdx;
                    }
                }
            }

            // if empty checker
            if (minSupIdx === -1 || minDemIdx === -1) break;


            const allocated = Math.min(supplies[minSupIdx], demands[minDemIdx]);

            fullCells.push({
                row: rowIndices[minSupIdx] + 1,
                col: colIndices[minDemIdx] + 1,
                cost: minVal,
                allocated: allocated,
            });

            supplies[minSupIdx] -= allocated;
            demands[minDemIdx] -= allocated;

            const removeRow = supplies[minSupIdx] === 0;
            const removeCol = demands[minDemIdx] === 0;



            if (removeRow) {
                matrix.splice(minSupIdx, 1);
                supplies.splice(minSupIdx, 1);
                rowIndices.splice(minSupIdx, 1);
            }
            if (removeCol) {
                matrix.forEach(rowArr => rowArr.splice(minDemIdx, 1));
                demands.splice(minDemIdx, 1);
                colIndices.splice(minDemIdx, 1);
            }

        }

        const isDegenerate = this.cols + this.rows - 1 !== fullCells.length;
        this.showResult({ fullCells: fullCells, isDegenerate: isDegenerate });
    }


    /**
    * ## Vogel method
    */
    vogel() {
        const matrix = this.balanceMatrix().map((row) => [...row]);
        const supplies = [...this.supplies];
        const demands = [...this.demands];

        const fullCells = [];



        const calcPenalty = (values) => {
            if (values.length === 0) return -Infinity;
            if (values.length === 1) return values[0];
            const sorted = [...values].sort((a, b) => a - b);
            return sorted[1] - sorted[0];
        };

        const rowIndices = matrix.map((_, idx) => idx);
        const colIndices = matrix[0] ? matrix[0].map((_, idx) => idx) : [];

        while (matrix.length > 0 && matrix[0].length > 0) {

            const numRows = matrix.length;
            const numCols = matrix[0].length;

            const rowPenalties = [];
            for (let r = 0; r < numRows; r++) {
                rowPenalties.push(calcPenalty(matrix[r]));
            }

            const colPenalties = [];
            for (let c = 0; c < numCols; c++) {
                const colVals = [];
                for (let r = 0; r < numRows; r++) {
                    colVals.push(matrix[r][c]);

                }
                colPenalties.push(calcPenalty(colVals));
            }


            let biggestRowPenalty = -Infinity;
            let biggestRowPenaltyIdx = 0;
            for (let r = 0; r < rowPenalties.length; r++) {
                if (rowPenalties[r] > biggestRowPenalty) {
                    biggestRowPenalty = rowPenalties[r];
                    biggestRowPenaltyIdx = r;
                }
            }

            let biggestColPenalty = -Infinity;
            let biggestColPenaltyIdx = 0;
            for (let c = 0; c < colPenalties.length; c++) {
                if (colPenalties[c] > biggestColPenalty) {
                    biggestColPenalty = colPenalties[c];
                    biggestColPenaltyIdx = c;
                }
            }


            let minVal = Infinity;
            let minSupIdx = -1;
            let minDemIdx = -1;

            if (biggestRowPenalty >= biggestColPenalty) {
                for (let c = 0; c < numCols; c++) {
                    const currentVal = matrix[biggestRowPenaltyIdx][c];
                    if (currentVal < minVal) {
                        minVal = currentVal;
                        minSupIdx = biggestRowPenaltyIdx;
                        minDemIdx = c;
                    }
                }
            } else {
                for (let r = 0; r < numRows; r++) {
                    const currentVal = matrix[r][biggestColPenaltyIdx];
                    if (currentVal < minVal) {
                        minVal = currentVal;
                        minSupIdx = r;
                        minDemIdx = biggestColPenaltyIdx;
                    }
                }
            }


            if (minSupIdx === -1 || minDemIdx === -1) break;

            const allocated = Math.min(supplies[minSupIdx], demands[minDemIdx]);

            fullCells.push({
                row: rowIndices[minSupIdx] + 1,
                col: colIndices[minDemIdx] + 1,
                cost: minVal,
                allocated: allocated,
            });

            supplies[minSupIdx] -= allocated;
            demands[minDemIdx] -= allocated;

            const removeRow = supplies[minSupIdx] === 0;
            const removeCol = demands[minDemIdx] === 0;

            if (removeRow) {
                matrix.splice(minSupIdx, 1);
                supplies.splice(minSupIdx, 1);
                rowIndices.splice(minSupIdx, 1);
            }
            if (removeCol) {
                matrix.forEach(rowArr => rowArr.splice(minDemIdx, 1));
                demands.splice(minDemIdx, 1);
                colIndices.splice(minDemIdx, 1);
            }

        }

        const isDegenerate = this.cols + this.rows - 1 !== fullCells.length;
        this.showResult({ fullCells: fullCells, isDegenerate: isDegenerate });

    }


    showResult({ fullCells, isDegenerate = false }) {
        let fullCellsSum = 0;
        const listItems = fullCells.map((cell) => {
            fullCellsSum += cell.cost * cell.allocated;
            return `<li>(${cell.row}, ${cell.col}) — Cost: ${cell.cost} &times; Allocated: ${cell.allocated}</li>`;
        });

        if (this.degeneracy) {
            this.degeneracy.innerText = isDegenerate ? "degenerate" : "non-degenerate";
        }

        if (this.totalDiv) {
            this.totalDiv.textContent = fullCellsSum;
        }

        if (this.fullCellsDiv) {
            this.fullCellsDiv.innerHTML = `<ul>${listItems.join("")}</ul>`;
        }

        console.log(fullCells);


        this.costCell.forEach((input) => (input.value = ""));

        if (this.showSolution) {
            fullCells.forEach((cell) => {
                if (cell.row <= table.rows && cell.col <= this.cols) {
                    const index = (cell.row - 1) * this.cols + (cell.col - 1);
                    if (this.costCell[index]) {
                        this.costCell[index].value = cell.allocated;
                    }
                }
            });
        }
    }



    balanceMatrix() {
        this.errorMsgPlace.textContent = "";
        const supSum = this.suppliesSum;
        const demSum = this.demandsSum;
        const cols = this.cols;
        const rows = this.rows;
        if (!this.isBalanced()) {

            if (!this.showBalancing) {
                this.errorMsgPlace.textContent = "The problem is unbalanced, it will be auto balanced for solution";
            }

            if (supSum > demSum) {
                // add col
                if (this.showBalancing) {
                    table.addBodyColumn({
                        boxInputVal: 0,
                        demandVal: supSum - demSum,
                        headerName: `D${cols + 1}`,
                        isDummy: true,
                    });
                    this.sync();
                } else {
                    // if no to show balancing then add the dummy in the matrix and supplies/demands
                    this.demands.push(supSum - demSum);
                    this.addDummyCol = true;
                }

            } else if (supSum < demSum) {
                // add row
                if (this.showBalancing) {
                    table.addBodyRow({
                        boxInputVal: 0,
                        supplyVal: demSum - supSum,
                        headerName: `S${rows + 1}`,
                        isDummy: true,
                    });
                    this.sync();
                } else {
                    // if no to show balancing then add the dummy in the matrix and supplies/demands
                    this.supplies.push(demSum - supSum);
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
        if (this.addDummyCol) {
            // add column of zeros by adding zero at the end of each row
            rows.forEach(arr => {
                arr.push(0);
            });
            this.cols++;
        }
        if (this.addDummyRow) {
            // add row of zeros to rows
            const dummyRow = [];
            for (let i = 0; i < this.cols; i++) {
                dummyRow.push(0);
            }
            rows.push(dummyRow);
            this.rows++;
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

document.getElementById("leastCostBtn").addEventListener("click", () => {
    const problem = new TransportationProblem();
    problem.leastCost();
});

document.getElementById("vogelBtn").addEventListener("click", () => {
    const problem = new TransportationProblem();
    problem.vogel();
});

