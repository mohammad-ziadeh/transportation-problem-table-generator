export class Table {
    constructor() {
        this.number_of_rows_input = document.getElementById("rows");
        this.number_of_columns_input = document.getElementById("cols");
        this.rows;
        this.cols;

        this.tableHeader = document.getElementById("table-header");
        this.tableBody = document.getElementById("table-body");
        this.tableFooter = document.getElementById("table-footer");


        // create table button
        this.createMatrixBtn = document.getElementById("createTableBtn");
        this.createMatrixBtn.addEventListener("click", () => this.createMatrix());
    }



    /**
     *  ### create an input an return it
     *  
     */
    createTableInput() {
        const input = document.createElement("input");
        input.min = 0;
        input.classList.add("table-input");
        input.type = "number";
        return input;
    }

    /**
     *  ### create cell
     */
    createCell({
        tag,
        classNames,
        text = "",
        hasInput = false,
        hasBox = false,
        boxInputVal = "",
        cellInputVal = "",
    }) {

        // create the tag
        const cell = document.createElement(tag);

        // add class to the created cell
        cell.classList.add(...classNames);

        // add text inside the cell if it's provided
        if (text) cell.textContent = text;


        if (hasInput) {

            // create input element form the function at the top
            const cellInput = this.createTableInput();
            if (cellInputVal !== "") {
                cellInput.value = cellInputVal;
            }
            if (hasBox) {
                const boxInput = this.createTableInput();
                // create div element
                const innerCellBox = document.createElement("div");
                // add class to the created element
                innerCellBox.classList.add("in-cell-box");

                // if there is value add it
                if (boxInputVal !== "") {
                    boxInput.value = boxInputVal;
                }
                // add the input inside the create div (the box)
                innerCellBox.appendChild(boxInput);
                // add the div (box) inside the cell
                cell.appendChild(innerCellBox);
                // add event listener when the box clicked it will focus the box input
                innerCellBox.addEventListener("click", (e) => {
                    e.stopPropagation();
                    boxInput.focus();
                });

                cell.appendChild(cellInput);
            } else {
                // if no div (box) needed then add the input directly inside the cell
                cell.appendChild(cellInput);
            }

            // add event listener when the cell clicked it will focus the cell input
            cell.addEventListener("click", () => cellInput.focus());
        }
        return cell;
    }


    /**
     *  ### create the table ###
     */
    createMatrix() {
        // reset the table on call
        this.tableHeader.innerHTML = "";
        this.tableBody.innerHTML = "";
        this.tableFooter.innerHTML = "";

        // display a note on table creation (how to use the table note)
        document.getElementById("usage-note").hidden = false;


        this.rows = Number(this.number_of_rows_input.value);
        this.cols = Number(this.number_of_columns_input.value);

        // ## starting the table build logic ## //

        // # Header row # //
        // add a row to the table which will include the headers
        const headerRow = document.createElement("tr");
        this.headerRow = headerRow;

        // the first element on the header row which will be and empty box 
        // create the header cell and add it to the row
        headerRow.append(this.createCell({
            tag: "th",
            classNames: ["header-cells"]
        }))

        // create the header cells for the Demand
        for (let h = 0; h < this.cols; h++) {
            headerRow.appendChild(this.createCell({
                tag: "th",
                classNames: ["header-cells"],
                text: `D${h + 1}`,
            }));
        }

        // create the last cell in the header row which will be the header for the Supply
        headerRow.appendChild(this.createCell({
            tag: "th",
            classNames: ["supply-header"],
            text: "Supply",
        }));

        // add the headerRow to the <thead> tag
        this.tableHeader.appendChild(headerRow);


        // # body cells # //
        // loop to create all body rows
        for (let r = 0; r < this.rows; r++) {
            this.addBodyRow({ headerName: `S${r + 1}` })
        }

        // # footer cells # //
        // creating the footer row
        const footerRow = document.createElement("tr");

        footerRow.appendChild(this.createCell({
            tag: "th",
            classNames: ["header-cells"],
            text: "Demand",
        }));

        for (let b = 0; b < this.cols; b++) {
            footerRow.appendChild(this.createCell({
                tag: "td",
                classNames: ["demand-cells", "footer-cells"],
                hasInput: true,
            }));
        }

        footerRow.appendChild(this.createCell({
            tag: "td",
            classNames: ["supply-demand-sum-cell", "footer-cells"],
            hasInput: true,
        }));

        // add the footerRow to the <tfoot> tag
        this.tableFooter.appendChild(footerRow);
    }


    addBodyColumn({ boxInputVal = "", cellInputVal = "", demandVal = "", headerName, isDummy = false } = {}) {

        // new header cell that come before supply header
        const headerRow = this.tableHeader.querySelector("tr");
        if (headerRow) {
            const demandHeaderCell = this.createCell({
                tag: "th",
                classNames: isDummy ? ["header-cells", "dummy-col"] : ["header-cells"],
                text: headerName,
            });
            headerRow.insertBefore(demandHeaderCell, headerRow.lastElementChild);
        }

        // new body cell for each row adding it at the before last cell (supply cells)
        this.tableBody.querySelectorAll("tr").forEach((row) => {
            const costCell = this.createCell({
                tag: "td",
                classNames: isDummy ? ["cost-cells", "dummy-col"] : ["cost-cells"],
                hasInput: true,
                hasBox: true,
                boxInputVal: boxInputVal,
                cellInputVal: cellInputVal,
            });
            row.insertBefore(costCell, row.lastElementChild);
        });

        // new footer cell
        const footerRow = this.tableFooter.querySelector("tr");
        if (footerRow) {
            const demandCell = this.createCell({
                tag: "td",
                classNames: isDummy ? ["demand-cells", "footer-cells", "dummy-col"] : ["demand-cells", "footer-cells"],
                hasInput: true,
                cellInputVal: demandVal,
            });
            footerRow.insertBefore(demandCell, footerRow.lastElementChild);
        }
        if (isDummy) {
            this.cols += 1;
        }
    }



    addBodyRow({ boxInputVal = "", supplyVal = "", headerName, isDummy = false }) {
        // create the body row
        const bodyRow = document.createElement("tr");
        if (isDummy) bodyRow.classList.add("dummy-row");

        // the first cell from each row will be header and it will contain the Demand row name
        bodyRow.appendChild(this.createCell({
            tag: "th",
            classNames: ["header-cells"],
            text: headerName,
        }));

        // loop to create the body cells which will have small boxes where u add the numbers in
        for (let b = 0; b < this.cols; b++) {
            bodyRow.appendChild(this.createCell({
                tag: "td",
                classNames: ["cost-cells"],
                hasInput: true,
                hasBox: true,
                boxInputVal: boxInputVal,
            }));
        }

        // the last cell in the body row which is supply
        bodyRow.appendChild(this.createCell({
            tag: "td",
            classNames: ["supply-cells"],
            hasInput: true,
            cellInputVal: supplyVal,
        }));

        // add the bodyRow to the <tbody> tag
        this.tableBody.appendChild(bodyRow);
        if (isDummy) {
            this.rows += 1;
        }
    }


    // to reset the dummy cols/rows for the new ones
    removeDummy() {
        const dummyCols = document.querySelectorAll(".dummy-col");
        if (dummyCols.length > 0) {
            dummyCols.forEach((cell) => cell.remove());
            this.cols -= 1;
        }

        const dummyRows = document.querySelectorAll(".dummy-row");
        if (dummyRows.length > 0) {
            dummyRows.forEach((row) => row.remove());
            this.rows -= 1;
        }
    }
}
