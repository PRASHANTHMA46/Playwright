import * as XLSX from 'xlsx';

export class ExcelUtil {
  static getCellData(sheet: string, row: number, col: number): string {
    const workbook = XLSX.readFile('testdata/testdata.xlsx');
    const worksheet = workbook.Sheets[sheet];
    const cell = worksheet[XLSX.utils.encode_cell({ r: row, c: col })];
    return cell?.v?.toString() ?? '';
  }
}
