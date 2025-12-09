import { useEffect, useState } from "react";
import api from "./axios";
type EmployeeType = {
	id: number;
	name: string;
	salary: number;
	address: {
		city: string;
		country: string;
	};
};

function App() {
	const [employees, setEmployees] = useState<EmployeeType[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  

	const fetchData = async () => {
		setIsLoading(true);
		setError(null);
		try {
			const response = await api.get("/employees");
			await new Promise(resolve => setTimeout(resolve, 2000));
			setEmployees(response.data);
		} catch (error) {
			console.error("Error fetching employees:", error);
			setError("Failed to fetch employees. Please try again later.");
		} finally {
			setIsLoading(false);
		}
	};

  const handleClick = () => {
    setEmployees([]);
		fetchData();
	};

	useEffect(() => {
		document.title = "My Frontend App";
		fetchData();
	}, []);

	return (
		<>
			<h1 className="bg-red-400"> This is the front end App</h1>
			<button
				onClick={handleClick}
        className="bg-blue-500 text-white px-4 py-2 rounded"
        disabled={isLoading}
			>
				Fetch Employees
			</button>

			{isLoading && <p>Loading...</p>}

			{error && <p style={{ color: "red" }}>{error}</p>}

			{!isLoading && (
				employees.length > 0 ? (
					<ul>
						Employees
						{employees.map((employee) => (
							<li key={employee.id}>
								{employee.name} - ${employee.salary} - {employee.address.city},{" "}
								{employee.address.country}
							</li>
						))}
					</ul>
				) : (
					<p>No employees found</p>
				)
      )}
      {error && <p className="text-red-500">{error}</p>}
		</>
	);
}

export default App;
