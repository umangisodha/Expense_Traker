import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./App.css";
import Layout from "./Layout/Layout";
import PrivateRoutes from "./auth/PrivateRoutes";
import ExpenseDetails from "./components/ExpenseDetails";
import ExpenseItemsPage from "./pages/ExpenseItemsPage";
import AddExpensePage from "./pages/AddExpensepages";
import Homepage from "./pages/Homepage";
import LoginPage from "./pages/LoginPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <PrivateRoutes>
        <Layout />
      </PrivateRoutes>
    ),
    children: [
      { index: true, element: <Homepage /> },
      { path: "add-expense", element: <AddExpensePage /> },
      { path: "expense-items", element: <ExpenseItemsPage /> },
      { path: "expenseDetails/:id", element: <ExpenseDetails /> },
    ],
  },
  { path: "/login", element: <LoginPage /> },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
