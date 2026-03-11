const express = require("express")
const app = express()
const PORT = 3000
const studentRoute = require("./routes/student.route")

app.use(express.json())
app.use('/service/students', studentRoute)

app.get("/", (req, res) => {
  res.send({
    message: "server is running"
    });
});

app.listen(PORT, () => {
  console.log(`SERVER RUNNING $ {port}`)
});
