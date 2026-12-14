async function renderTableBlob() {
    const tableNode = document.getElementById("table");
    if (!tableNode || tableNode.rows.length === 0) return null;

    return await htmlToImage.toBlob(tableNode, {
        pixelRatio: 4,
        backgroundColor: "#ffffff",
        style: {
            margin: "0"
        }
    });
}


async function exportAsImg() {
    const blob = await renderTableBlob();
    if (!blob) return;

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.download = "transportation-problem-matrix.png";
    link.href = url;
    link.click();
    URL.revokeObjectURL(url);
}




function exportAsPdf() {
    const element = document.getElementById("table");

    const rect = element.getBoundingClientRect();
    margin = 5;
    const pdfWidth = rect.width + (margin * 2);
    const pdfHeight = rect.height + (margin * 2);

    const orientation = pdfWidth > pdfHeight ? 'landscape' : 'portrait';

    const options = {
        margin: margin,
        filename: 'document.pdf',
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true },
        jsPDF: {
            unit: 'px',
            format: [pdfWidth, pdfHeight],
            orientation: orientation
        }
    };

    html2pdf().set(options).from(element).save();
}