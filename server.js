const express = require("express")
const { Pool } = require("pg")
const app = express()

const pool = new Pool({
	user: "admin",
	host: "db",
	database: "mydatabase",
	password: "password123",
	port: 5432
});

app.get("/" , (req ,res) => {
	res.send("hello from the server this is the experiment 6");
});
app.get("/users" , async(req ,res) => {
	try{
		const result = await pool.query('SELECT * FROM users');
		res.json(result.rows);
	} catch(error){
		res.status(500).send(error.message)
	}
});
const port = 5000
app.listen(port , () => {
	console.log(`http://localhost:${port}`);
});
