import LoginPage from "./components/LoginPage";
import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";

import Addusers from "./pages/Addusers";
import EditProfile from "./pages/EditProfile";
import ManageRoles from "./pages/ManageRolesPage";
import ProfilePage from "./pages/ProfilePage";

function App() {
  return(
<>
   <LoginPage />
      </>
 );
}

export default App;