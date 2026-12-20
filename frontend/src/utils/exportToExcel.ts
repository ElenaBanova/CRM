import writeExcelFile from "write-excel-file/browser";
import {IOrder} from "@/interfaces/IOrder";
import {formatDate} from "@/utils/date";

const columns: { header: string; key: string }[] = [
    {header: 'ID', key: 'rowNumber'},
    {header: 'Name', key: 'name'},
    {header: 'Surname', key: 'surname'},
    {header: 'Email', key: 'email'},
    {header: 'Phone', key: 'phone'},
    {header: 'Age', key: 'age'},
    {header: 'Course', key: 'course'},
    {header: 'Course_Format', key: 'course_format'},
    {header: 'Course_Type', key: 'course_type'},
    {header: 'Status', key: 'status'},
    {header: 'Summa', key: 'sum'},
    {header: 'Already_Paid', key: 'already_paid'},
    {header: 'Created_At', key: 'created_at'},
    {header: 'Group', key: 'groupName'},
    {header: 'Manager', key: 'managerInfo'},
];

export const exportToExcel = async (data: IOrder[]) => {
    const headerRow = columns.map(column => ({
        value: column.header,
        fontWeight: 'bold' as const,
        textColor: '#FFFFFF',
        backgroundColor: '#76B852',
        borderStyle: 'medium' as const,
        borderColor: '#000000',
    }));

    const bodyRows = data.map(item => {
        const rowData = {
            ...(item as unknown as Record<string, unknown>),
            created_at: formatDate(item.created_at),
        } as Record<string, unknown>;

        return columns.map(column => {
            const value = rowData[column.key];
            return {
                value: value === undefined || value === null || value === ''
                    ? undefined
                    : typeof value === 'number' ? value : String(value),
                borderStyle: 'thin' as const,
                borderColor: '#000000',
            };
        });
    });

    const sheetData = [headerRow, ...bodyRows];


    const columnWidths = columns.map((column, index) => {
        let maxLength = column.header.length;
        bodyRows.forEach(row => {
            const value = row[index].value;
            if (value !== undefined) {
                maxLength = Math.max(maxLength, String(value).length);
            }
        });
        return {width: Math.min(maxLength + 2, 30)};
    });


    const blob = await writeExcelFile(sheetData, {columns: columnWidths}).toBlob()
    const url = URL.createObjectURL(blob)

    const a = document.createElement('a')
    a.href = url
    a.download = 'orders.xlsx'
    a.click()

    URL.revokeObjectURL(url)
}