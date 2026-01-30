import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import domtoimage from "dom-to-image";

const exportArrayToExcel = (data,uniqueSuffix) => {
    if(!Array.isArray(data)){
        return;
    }
    const worksheet = XLSX.utils.json_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Sheet1");

    const excelBuffer = XLSX.write(workbook, { bookType: "xlsx", type: "array" });
    const blob = new Blob([excelBuffer], { type: "application/octet-stream" });
    const uniqueId = uniqueSuffix || Date.now();
    saveAs(blob, `chart-data-${uniqueId}.xlsx`);
};

const exportArrayToCsv = (data,uniqueSuffix) => {
    if(!Array.isArray(data)){
        return;
    }
    const worksheet = XLSX.utils.json_to_sheet(data);
    const csvOutput = XLSX.utils.sheet_to_csv(worksheet);
    const blob = new Blob([csvOutput], { type: "text/csv;charset=utf-8;" });
    const uniqueId = uniqueSuffix || Date.now();
    saveAs(blob, `chart-data-${uniqueId}.csv`);
};
const exportSvgToImage = (ref,uniqueSuffix)=>{
    if(!ref){
        return;
    }
    domtoimage.toBlob(ref).then((blob) => {
        const uniqueId = uniqueSuffix || Date.now();
        saveAs(blob, `chart-${uniqueId}.png`);
    });
}
export { exportArrayToExcel, exportArrayToCsv, exportSvgToImage}