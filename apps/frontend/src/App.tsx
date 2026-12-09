
import EmployeeList from "./components/common/employee_list/employee_list";
import Header from "./components/common/header/header";
import Footer from "./components/common/footer/footer";
import { NewEmployeeForm } from "./components/common/new_employee_form/new_employee_form";
import { useState, useEffect } from "react";
import { useAuth } from "@clerk/react";
import * as EmployeeRepo from "../src/apis/employeeRepo";
import type { DepartmentData } from "../../../shared/types/department_data_type";
import type { ManagementRole } from "../../../shared/types/management_role_type";
import OrganizationTable from "./components/common/organization_page/organization_page";
import * as organizationRepo from "../src/apis/organizationRepo";
import { Nav } from "./components/common/nav/nav";
import { Routes, Route } from "react-router-dom";

function App() {

    // Clerk authentication
    const { getToken, isLoaded, isSignedIn } = useAuth();

    // Initialize state for employees
    const [employees, setEmployees] = useState<DepartmentData>({});

    // Initialize state for management roles
    const [managers, setManagers] = useState<ManagementRole>({});

    // Fetch employees and management data when Clerk authentication is ready
    useEffect(() => {

        if (!isLoaded || !isSignedIn) return;

        async function loadEmployees() {
            try {
                const sessionToken = await getToken();

                if (!sessionToken) {
                    throw new Error("Unable to retrieve Clerk session token.");
                }

                const data = await EmployeeRepo.fetchEmployees(sessionToken);
                setEmployees(data);

            } catch (error) {
                console.error("Error loading employees:", error);
            }
        }

        async function loadManagement() {
            try {
                const sessionToken = await getToken();

                if (!sessionToken) {
                    throw new Error("Unable to retrieve Clerk session token.");
                }

                const data = await organizationRepo.fetchManagement(sessionToken);
                setManagers(data);

            } catch (error) {
                console.error("Error loading management:", error);
            }
        }

        loadEmployees();
        loadManagement();

    }, [isLoaded, isSignedIn, getToken]);


    return (
        <Routes>
            {/* Home Page */}
            <Route
                path="/"
                element={
                    <>
                        <Header />
                        <Nav />
                        <Footer />
                    </>
                }
            />
            {/* Employees Page */}
            <Route
                path="/employees"
                element={
                    <>
                        <Header />
                        <Nav />
                        {/* Admin-only employee creation form */}
                        <NewEmployeeForm
                            employees={employees}
                            setEmployees={setEmployees}
                        />
                        {/* Employee list */}
                        <EmployeeList
                            employees={employees}
                        />

                        <Footer />
                    </>
                }
            />

            {/* Organization Page */}
            <Route
                path="/organization"
                element={
                    <>
                        <Header />
                        <Nav />
                        <OrganizationTable
                            managers={managers}
                            setManagers={setManagers}
                        />
                        <Footer />
                    </>
                }
            />

        </Routes>
    );
}

// Export component to main.tsx
export default App;
