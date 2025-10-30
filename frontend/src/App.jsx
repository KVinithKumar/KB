import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext";
import Signin from "./auth/Signin";
import DirectorDashboard from "./pages/DirectorDashboard";
import PMDashboard from "./pages/pm/Dashboard";
import HrDashboard from "./pages/hr/HrDashboard";
import EMDashboard from "./pages/employee/Dashboard";
import PrivateRoute from "./utils/PrivateRoute";
import Layout from "./components/Layout"; // new wrapper
import Footer from "./components/Footer";
import EmployeeAdd from "./pages/director/EmployeeADD";
import AddEmployeeCredentials from "./pages/hr/AddEmployeeCredentials";
import Credentials from "./pages/hr/credentials";
import HrCredentialsAdd from "./pages/director/HrCredentialsAdd";
import AssignCredentials from "./pages/director/AssignCredentials";
import EmployeeDetails from "./pages/hr/employeeDetails";
import PmDetails from "./pages/hr/pmDetails";
import MyTeam from "./pages/pm/MyTeam";
import Profile from "./pages/employee/Profile";
import TasksAssigned from "./pages/employee/TaskAssigned";
import LeaveApplication from "./pages/employee/LeaveApplication";
import HolidayList from "./pages/employee/HolidayList";
import ImportantNotices from "./pages/employee/ImportantNotices";
import Messenger from "./pages/employee/Messenger"; // 1. Imported Messenger

function App() {
  return (
    <ThemeProvider>
      <Router>
        <Routes>
          {/* Public Route */}
          <Route path="/" element={<Signin />} />

          {/* ------------------- */}
          {/* Director Routes */}
          {/* ------------------- */}
          <Route
            path="/director"
            element={
              <PrivateRoute role="director">
                <Layout>
                  <DirectorDashboard />
                </Layout>
              </PrivateRoute>
            }
          />
          <Route path="/director/create-employee" element={
            <PrivateRoute role="director">
              <Layout>
                <EmployeeAdd/>
              </Layout>
            </PrivateRoute>
          } />
         <Route path="/director/HrCredentials" element={
            <PrivateRoute role="director">
              <Layout>
                <HrCredentialsAdd/>
              </Layout>
            </PrivateRoute>
          } />
          <Route path="/director/assign-credentials/:employeeId" element={
            <PrivateRoute role="director">
              <Layout>
                <AssignCredentials/>
              </Layout>
            </PrivateRoute>
          } />

          {/* ------------------- */}
          {/* PM Routes */}
          {/* ------------------- */}
          <Route
            path="/projectmanager"
            element={
              <PrivateRoute role="project managers">
                <Layout>
                  <PMDashboard />
                </Layout>
              </PrivateRoute>
            }
          />
           <Route 
            path="/pm/my-team"
            element={
              <PrivateRoute role="project managers">
                <Layout>
                  <MyTeam />
                </Layout>
              </PrivateRoute>
            }
          />

          {/* ------------------- */}
          {/* HR Routes */}
          {/* ------------------- */}
          <Route
            path="/hr"
            element={
              <PrivateRoute role="hr">
                <Layout>
                  <HrDashboard />
                </Layout>
              </PrivateRoute>
            }
          />
          <Route
            path="/hr/add-credentials"
            element={
              <PrivateRoute role="hr">
                <Layout>
                  <AddEmployeeCredentials/>
                </Layout>
              </PrivateRoute>
            }
          />
          <Route 
            path="/hr/employee-records"
            element={
              <PrivateRoute role="hr">
                <Layout>
                  <EmployeeDetails />
                </Layout>
              </PrivateRoute>
            }
          /> 
           <Route 
            path="/hr/pm-records"
            element={
              <PrivateRoute role="hr">
                <Layout>
                  <PmDetails />
                </Layout>
              </PrivateRoute>
            }
          /> 
          <Route 
            path="/hr/credentials"
            element={
              <PrivateRoute role="hr">
                <Layout>
                  <Credentials />
                </Layout>
              </PrivateRoute>
            }
          />

          {/* ------------------- */}
          {/* Employee Routes */}
          {/* ------------------- */}
          <Route
            path="/employee"
            element={
              <PrivateRoute role="employee">
                <Layout>
                  <EMDashboard />
                </Layout>
              </PrivateRoute>
            }
            end // Ensures this only matches /employee
          />
          <Route 
            path="/employee/my-profile"
            element={
              <PrivateRoute role="employee">
                <Layout>
                  <Profile />
                </Layout>
              </PrivateRoute>
            }
          />
          <Route
            path="/employee/tasks"
            element={
              <PrivateRoute role="employee">
                <Layout>
                  <TasksAssigned />
                </Layout>
              </PrivateRoute>
            }
          />
          <Route
            path="/employee/leave-application"
            element={
              <PrivateRoute role="employee">
                <Layout>
                  <LeaveApplication />
                </Layout>
              </PrivateRoute>
            }
          />
          <Route
            path="/employee/holiday-list"
            element={
              <PrivateRoute role="employee">
                <Layout>
                  <HolidayList />
                </Layout>
              </PrivateRoute>
            }
          />
          <Route
            path="/employee/notices"
            element={
              <PrivateRoute role="employee">
                <Layout>
                  <ImportantNotices />
                </Layout>
              </PrivateRoute>
            }
          />
          
          {/* 2. Added new route for Messenger */}
          <Route
            path="/employee/messenger"
            element={
              <PrivateRoute role="employee">
                <Layout>
                  <Messenger />
                </Layout>
              </PrivateRoute>
            }
          />
        </Routes>
        <Footer/>
      </Router>
    </ThemeProvider>
  );
}

export default App;
