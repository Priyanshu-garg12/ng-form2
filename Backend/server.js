const express = require("express");
const app = express();
const cors = require("cors");

app.use(
  cors({
    origin: "http://localhost:4200",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);

app.use(express.json());

let arr = [];

app.post("/api/newemployee", (req, res) => {
  let employee = {
    id: arr.length + 1,
    name: req.body.name,
    email: req.body.email,
    phone: req.body.phoneno,
    department: req.body.department,
    address: req.body.address,
  };
  arr.push(employee);
  res.json({
    message: "Data received successfully in Backend",
    data: req.body,
  });
});

app.get("/api/employees", (req, res) => {
  res.send(arr);
});

// app.put("/api/employees/:id", (req, res) => {
//   const id = parseInt(req.params.id);
//   if (id >= 0 && id < arr.length) {
//     arr[id] = req.body;
//     res.json({ message: "Employee updated successfully" });
//   } else {
//     res.status(404).json({ message: "Employee not found" });
//   }
// });

app.delete("/api/employees/:id", (req, res) => {
  const id = parseInt(req.params.id);
  if (id >= 0 && id < arr.length) {
    arr.splice(id, 1);
    res.json({ message: "Employee deleted successfully", data: arr });
  } else {
    res.status(404).json({ message: "Employee not found" });
  }
});

const port = 5000;

app.listen(port, () => console.log(`Server running on port ${port} 🔥`));
