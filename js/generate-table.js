class Table {
    number_of_rows_input;
    number_of_columns_input;
    tableHeader;
    tableBody;
    tableFooter;

    constructor() {
        this.number_of_rows_input = document.getElementById("rows");
        this.number_of_columns_input = document.getElementById("cols");
        this.tableHeader = document.getElementById("table-header");
        this.tableBody = document.getElementById("table-body");
        this.tableFooter = document.getElementById("table-footer");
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
        className,
        text = "",
        hasInput = false,
        hasBox = false,
    }) {

        // create the tag
        const cell = document.createElement(tag);

        // add class to the created cell
        cell.classList.add(className);

        // add text inside the cell if it's provided
        if (text) cell.textContent = text;


        if (hasInput) {

            // create input element form the function at the top
            const cellInput = this.createTableInput();

            if (hasBox) {
                const boxInput = this.createTableInput();
                // create div element
                const innerCellBox = document.createElement("div");
                // add class to the created element
                innerCellBox.classList.add("in-cell-box");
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

        // getting the number of rows and cols from the inputs at the top
        const rows = Number(this.number_of_rows_input.value);
        const cols = Number(this.number_of_columns_input.value);


        // ## starting the table build logic ## //

        // # Header row # //
        // add a row to the table which will include the headers
        const headerRow = document.createElement("tr");

        // the first element on the header row which will be and empty box 
        // create the header cell and add it to the row
        headerRow.append(this.createCell({
            tag: "th",
            className: "header-cells"
        }))

        // create the header cells for the Demand
        for (let h = 0; h < cols; h++) {
            headerRow.appendChild(this.createCell({
                tag: "th",
                className: "header-cells",
                text: `D${h + 1}`,
            }));
        }

        // create the last cell in the header row which will be the header for the Supply
        headerRow.appendChild(this.createCell({
            tag: "th",
            className: "header-cells",
            text: "Supply",
        }));

        // add the headerRow to the <thead> tag
        this.tableHeader.appendChild(headerRow);


        // # body cells # //
        // loop to create all body rows
        for (let r = 0; r < rows; r++) {
            // create the body row
            const bodyRow = document.createElement("tr");

            // the first cell from each row will be header and it will contain the Demand row name
            bodyRow.appendChild(this.createCell({
                tag: "th",
                className: "header-cells",
                text: `S${r + 1}`,
            }));

            // loop to create the body cells which will have small boxes where u add the numbers in
            for (let b = 0; b < cols; b++) {
                bodyRow.appendChild(this.createCell({
                    tag: "td",
                    className: "body-cells",
                    hasInput: true,
                    hasBox: true,
                }));
            }

            // the last cell in the body row that will include input without box
            bodyRow.appendChild(this.createCell({
                tag: "td",
                className: "body-cells",
                hasInput: true,
            }));

            // add the bodyRow to the <tbody> tag
            this.tableBody.appendChild(bodyRow);
        }

        // # footer cells # //
        // creating the footer row
        const footerRow = document.createElement("tr");

        footerRow.appendChild(this.createCell({
            tag: "th",
            className: "header-cells",
            text: "Demand",
        }));

        for (let b = 0; b < cols; b++) {
            footerRow.appendChild(this.createCell({
                tag: "td",
                className: "footer-cells",
                hasInput: true,
            }));
        }

        footerRow.appendChild(this.createCell({
            tag: "td",
            className: "footer-cells",
            hasInput: true,
        }));

        // add the footerRow to the <tfoot> tag
        this.tableFooter.appendChild(footerRow);
    }

}

function createTable() {
    const t = new Table;
    return t.createMatrix();
}