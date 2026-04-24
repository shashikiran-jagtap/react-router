import { NavLink, Route, Routes } from "react-router";
import Home from "./Home";
import About from "./About";
import Navbar from "./Navbar";
import Login from "./Login";
import Error404 from "./Error404";
import College from "./College";
import Student from "./Student";
import Departments from "./Departments";
import Details from "./Details";
import UserList from "./UserList";
import UserDetails from "./userDetails";

function App() {
  return (
    <div>
      {/* <Navbar /> */}

      <Routes>
        <Route element={<Navbar />}>
          <Route path="/" element={<Home />} />
          <Route path="/users/list?" element={<UserList />} />
          <Route path="/users/:id/:name?" element={<UserDetails />} />

          <Route path="in">
            <Route path="/in/user">
              <Route path="/in/user/about" element={<About />} />
              <Route path="/in/user/login" element={<Login />} />
            </Route>
          </Route>
        </Route>
        <Route path="/college" element={<College />}>
          <Route index element={<Student />} />
          <Route path="department" element={<Departments />} />
          <Route path="details" element={<Details />} />
        </Route>
        <Route path="*" element={<Error404 />} />
      </Routes>
    </div>
  );
}

export default App;
