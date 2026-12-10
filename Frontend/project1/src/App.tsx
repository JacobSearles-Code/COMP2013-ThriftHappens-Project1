import './styles.css'
import {Route, BrowserRouter, Routes} from "react-router-dom";
import NotAuthorizedPage from "./Components/NotAuthorizedPage.tsx";
import PrivateRoute from "./Components/PrivateRoute.tsx";
import RegisterPage from "./Components/RegisterPage.tsx";
import LoginPage from "./Components/LoginPage.tsx";
import PageNotFound from "./Components/PageNotFound.tsx";
import HomePage from "./Components/HomePage.tsx";
import BrowsePage from "./Components/BrowsePage.tsx";
import CustomerPage from "./Components/CustomerPage.tsx";
import AdminPage from "./Components/AdminPage.tsx";
import Layout from "./Components/Layout.tsx";


function App() {
  return (
    <div>
        <title>Thrift Happens</title>
        <BrowserRouter>
            <Routes>
                <Route element={<Layout />} >
                    <Route path="/" element={<HomePage />} />
                    <Route path="/browse" element={<BrowsePage />} />
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/register" element={<RegisterPage />} />
                    <Route element={<PrivateRoute requiredRole="customer" />}>
                        <Route path="/shop" element={<CustomerPage />} />
                    </Route>
                    <Route element={<PrivateRoute requiredRole="admin" />}>
                        <Route path="/admin" element={<AdminPage />} />
                    </Route>
                    <Route path="/not-authorized" element={<NotAuthorizedPage />} />
                    <Route path="*" element={<PageNotFound />} />
                </Route>
            </Routes>
        </BrowserRouter>
    </div>
  )
}

export default App
