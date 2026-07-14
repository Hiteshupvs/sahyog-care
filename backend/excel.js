const ExcelJS = require("exceljs");
const fs = require("fs");

const FILE = "C:\\Users\\DELL\\OneDrive\\Documents\\Greens\\Web+Bot\\./CustomerData.xlsx";

async function saveCustomer(customer) {
    const workbook = new ExcelJS.Workbook();

    if (fs.existsSync(FILE))
        await workbook.xlsx.readFile(FILE);

    let sheet = workbook.getWorksheet("Customers");

    if (!sheet) {
        sheet = workbook.addWorksheet("Customers");

        sheet.columns = [
            { header: "ID", key: "id", width: 10 },
            { header: "Name", key: "name", width: 25 },
            { header: "Age", key: "age", width: 10 },
            { header: "Phone", key: "phone", width: 20 },
            { header: "Date", key: "date", width: 25 }
        ];
    }

    sheet.addRow({
        id: customer.id,
        name: customer.name,
        age: customer.age,
        phone: customer.phone,
        date: new Date().toLocaleString()
    });

    await workbook.xlsx.writeFile(FILE);
}

async function saveMessage(msg) {

    const workbook = new ExcelJS.Workbook();

    if (fs.existsSync(FILE))
        await workbook.xlsx.readFile(FILE);

    let sheet = workbook.getWorksheet("Chat History");

    if (!sheet) {

        sheet = workbook.addWorksheet("Chat History");

        sheet.columns = [
            { header: "Customer ID", key: "customer_id", width: 15 },
            { header: "Sender", key: "sender", width: 15 },
            { header: "Message", key: "message", width: 80 },
            { header: "Date", key: "date", width: 25 }
        ];
    }

    sheet.addRow({
        customer_id: msg.customer_id,
        sender: msg.sender,
        message: msg.message,
        date: new Date().toLocaleString()
    });

    await workbook.xlsx.writeFile(FILE);
}

module.exports = {
    saveCustomer,
    saveMessage
};