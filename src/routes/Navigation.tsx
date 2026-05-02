import {
  BrowserRouter as Router,
  Routes,
  Route,
  NavLink,
  Navigate,
} from "react-router-dom";

import logo from "../logo.svg";
import { routes } from './routes';
import { Suspense } from "react";

export const Navigation = () => {
  return (
  
    <Router>
      <div className="main-layout">
        <nav>
          <img src={logo} alt="React Logo" />
          <ul>
            {/* <li>
              <NavLink to="/lazy1" className={({ isActive }) => isActive ? 'nav-active' : ''}>Lazy1</NavLink>
            </li>
            <li>
              <NavLink to="/lazy2" className={({ isActive }) => isActive ? 'nav-active' : ''}>Lazy2</NavLink>
            </li>
            <li>
              <NavLink to="/lazy3" className={({ isActive }) => isActive ? 'nav-active' : ''}>Lazy3</NavLink>
            </li> */}
            {routes.map((route) => (
              <li key={route.to}> 
                <NavLink
                  to={route.to}
                  className={({ isActive }) => (isActive ? "nav-active" : "")}
                >
                  {route.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
  <Suspense fallback={<span>Loading...</span>} >

        <Routes>
          {
            routes.map((route) => (
              <Route key={route.to} path={route.path} element={ < route.Component />} />
            ))
          }
           <Route path="/*" element= { <Navigate to={ routes[0].to } replace  /> } />
        </Routes>
  </Suspense>

      </div>
    </Router>
  );
};
