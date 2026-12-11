const number_of_rows_input = document.getElementById("rows");
const number_of_columns_input = document.getElementById("cols");
const tableHeader = document.getElementById("table-header");
const tableBody = document.getElementById("table-body");
const tableFooter = document.getElementById("table-footer");

/**
 *  ### create an input an return it
 *  
 */
function createTableInput() {
    const input = document.createElement("input");
    input.min = 0;
    input.classList.add("table-input");
    input.type = "number";
    return input;
}

/**
 *  ### create cell
 */
function createCell({
    tag,
    className,
    text = "",
    hasInput = false,
    hasBox = false,
}) {

    // create the tag
    cell = document.createElement(tag);

    // add class to the created cell
    cell.classList.add(className);

    // add text inside the cell if it's provided
    if (text) cell.textContent = text;


    if (hasInput) {

        // create input element form the function at the top
        const cellInput = createTableInput();

        if (hasBox) {
            // create div element
            const innerCellBox = document.createElement("div");
            // add class to the created element
            innerCellBox.classList.add("in-cell-box");
            // add the input inside the create div (the box)
            innerCellBox.appendChild(cellInput);
            // add the div (box) inside the cell
            cell.appendChild(innerCellBox);
        } else {
            // if no div (box) needed then add the input directly inside the cell
            cell.appendChild(cellInput);
        }

        // add event listener when the cell clicked it will focus the input
        cell.addEventListener("click", () => cellInput.focus());
    }
    return cell;
}


/**
 *  ### create the table ###
 */
function createMatrix() {
    // reset the table on call
    tableHeader.innerHTML = "";
    tableBody.innerHTML = "";
    tableFooter.innerHTML = "";

    // display a note on table creation (how to use the table note)
    document.getElementById("usage-note").hidden = false;

    // getting the number of rows and cols from the inputs at the top
    const rows = Number(number_of_rows_input.value);
    const cols = Number(number_of_columns_input.value);


    // ## starting the table build logic ## //

    // # Header row # //
    // add a row to the table which will include the headers
    const headerRow = document.createElement("tr");

    // the first element on the header row which will be and empty box 
    // create the header cell and add it to the row
    headerRow.append(createCell({
        tag: "th",
        className: "header-cells"
    }))

    // create the header cells for the Demand
    for (let h = 0; h < cols; h++) {
        headerRow.appendChild(createCell({
            tag: "th",
            className: "header-cells",
            text: `D${h + 1}`,
        }));
    }

    // create the last cell in the header row which will be the header for the Supply
    headerRow.appendChild(createCell({
        tag: "th",
        className: "header-cells",
        text: "Supply",
    }));

    // add the headerRow to the <thead> tag
    tableHeader.appendChild(headerRow);


    // # body cells # //
    // loop to create all body rows
    for (let r = 0; r < rows; r++) {
        // create the body row
        const bodyRow = document.createElement("tr");

        // the first cell from each row will be header and it will contain the Demand row name
        bodyRow.appendChild(createCell({
            tag: "th",
            className: "header-cells",
            text: `S${r + 1}`,
        }));

        // loop to create the body cells which will have small boxes where u add the numbers in
        for (let b = 0; b < cols; b++) {
            bodyRow.appendChild(createCell({
                tag: "td",
                className: "body-cells",
                hasInput: true,
                hasBox: true,
            }));
        }

        // the last cell in the body row that will include input without box
        bodyRow.appendChild(createCell({
            tag: "td",
            className: "body-cells",
            hasInput: true,
        }));

        // add the bodyRow to the <tbody> tag
        tableBody.appendChild(bodyRow);
    }

    // # footer cells # //
    // creating the footer row
    const footerRow = document.createElement("tr");

    footerRow.appendChild(createCell({
        tag: "th",
        className: "header-cells",
        text: "Demand",
    }));

    for (let b = 0; b < cols; b++) {
        footerRow.appendChild(createCell({
            tag: "td",
            className: "footer-cells",
            hasInput: true,
        }));
    }

    footerRow.appendChild(createCell({
        tag: "td",
        className: "footer-cells",
        hasInput: true,
    }));

    // add the footerRow to the <tfoot> tag
    tableFooter.appendChild(footerRow);
}
