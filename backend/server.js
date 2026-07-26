require("dotenv").config();
const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

//Test Route

app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Backend Running 🚀"
    });
});

//Register Customer

app.post("/register", (req, res) => {

    const { name, age, phone } = req.body;

    const sql = `
        INSERT INTO customers(name, age, phone)
        VALUES (?, ?, ?)
    `;

    db.query(sql, [name, age, phone], (err, result) => {

        if (err) {
            console.log(err);
            return res.status(500).json({
                success: false,
                error: err
            });
        }

        res.json({
            success: true,
            customerId: result.insertId
        });

    });

});

//Save Chat Message

app.post("/message", (req, res) => {

    const {
        customer_id,
        sender,
        message
    } = req.body;

    const sql = `
        INSERT INTO chat_messages(customer_id, sender, message)
        VALUES (?, ?, ?)
    `;

    db.query(sql,
        [customer_id, sender, message],
        (err) => {

            if (err) {
                console.log(err);
                return res.status(500).json({
                    success: false
                });
            }

            res.json({
                success: true
            });

        });

});

//Quote Request

app.post("/quote", (req, res) => {

    const {
        customer_id,
        plan_name
    } = req.body;

    const sql = `
        INSERT INTO quotes(customer_id, plan_name)
        VALUES (?, ?)
    `;

    db.query(sql,
        [customer_id, plan_name],
        (err) => {

            if (err) {
                console.log(err);
                return res.status(500).json({
                    success: false
                });
            }

            res.json({
                success: true
            });

        });

});

//Callback Request

app.post("/callback", (req, res) => {

    const { customer_id } = req.body;

    const sql = `
        INSERT INTO callbacks(customer_id)
        VALUES (?)
    `;

    db.query(sql,
        [customer_id],
        (err) => {

            if (err) {
                console.log(err);
                return res.status(500).json({
                    success: false
                });
            }

            res.json({
                success: true
            });

        });

});

//Get All Customers

app.get("/customers", (req, res) => {

    db.query(
        "SELECT * FROM customers ORDER BY id DESC",
        (err, result) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json(result);

        });

});

//Get Chat History

app.get("/messages/:id", (req, res) => {

    const customerId = req.params.id;

    db.query(
        "SELECT * FROM chat_messages WHERE customer_id=? ORDER BY created_at ASC",
        [customerId],
        (err, result) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json(result);

        });

});

const { getAccessToken } = require("./tcn");
console.log("getAccessToken =", getAccessToken);


app.get("/token-test", async (req, res) => {
    console.log("TOKEN TEST HIT");

    try {
        const token = await getAccessToken();

        console.log("TOKEN:", token);

        res.json({
            success: true,
            token
        });

    } catch (err) {
        console.log("ERROR:", err);

        res.status(500).json({
            success: false,
            error: err.message
        });
    }
});

app.get("/test", (req, res) => {
    res.send("TEST OK");
});

//Start Server


const PORT = process.env.PORT || 5000;

// app.listen(PORT, () => {
//   console.log("==================================");
//   console.log(`🚀 Server Running`);
//   console.log(`http://localhost:${PORT}`);
//   console.log("==================================");
// });

app.listen(PORT, () => {

    console.log("==================================");
    console.log(`🚀 Server Running`);
    console.log(`Server started on port ${PORT}`);    
    console.log("==================================");

});

console.log("========== TCN ==========");
console.log(process.env.TCN_CLIENT_ID);
console.log(process.env.TCN_BILLING_ID);
console.log(process.env.MY_PHONE);
console.log("=========================");