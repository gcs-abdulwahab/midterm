import cors from "cors";
import express from "express";
import type { EmployeeType } from "./types/EmployeeType";

let employees: EmployeeType[] = [
	{
		id: 1,
		name: "Jawad",
		salary: 30000,
		address: {
			city: "Lahore",
			country: "Pakistan",
		},
	},
	{
		id: 2,
		name: "Fahad",
		salary: 90000,
		address: {
			city: "Faisalabad",
			country: "Pakistan",
		},
	},
	{
		id: 3,
		name: "Zahid",
		salary: 100000,
		address: {
			city: "Gujranwala",
			country: "Pakistan",
		},
	},
];

const app = express();
app.use(cors());
app.use(express.json());
const PORT: number = Number(process.env.PORT) || 3000;

app.get("/employees", (req, res) => {

	

	return res.status(200).json(employees);
	
	
});

app.post("/employees", (req, res) => {
	console.log("in the post method");

	// console.log(req.body)

	return res.status(201).json({
		message: "employee created successfully!",
		data: {
			id: 4,
			name: "New Employee",
			salary: 50000,
			address: {
				city: "New City",
				country: "New Country",
			},
		},
	});
});

app.get("/employees/:id", (req, res) => {
	const emp_id = Number(req.params.id);

	const employee: EmployeeType | undefined = employees.find((emp) => {
		return emp.id == emp_id;
	});
	// console.log(employee)

	if (!employee) {
		return res.status(404).send("employee not found");
	}

	return res.json(employee);
});

app.delete("/employees/:id", (req, res) => {
	const emp_id = Number(req.params.id);
	const employee = employees.find((emp) => emp.id == emp_id);
	if (!employee) {
		return res.status(404).send("employee not found");
	}

	deleteEmployee(emp_id);

	return res.json({ message: "employee deleted successfully!!!!!!" });
});

app.listen(PORT, () => {
	console.log(`Server is running on http://localhost:${PORT}`);
});

const deleteEmployee = (id: number) => {
	employees = employees.filter((emp) => emp.id != id);
	return true;
};

const id = 2;
console.log(employees.filter((emp) => emp.id != id));

// const getEmployeeById = (id:number):EmployeeType | undefined => {
//     return employees.filter((emp) => emp.id == id)[0];

// }

// const di = employees.findIndex((emp) => emp.id === 2);

// employees.splice(di, 1);

// console.log(employees)
