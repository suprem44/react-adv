import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom'
import { FormikBasicPage, FormikYupAbstract, FormikYupComponents, FormikYupPage, RegisterFormikPage, RegisterPage , DynamicForm} from '../03-forms/pages'

import logo from '../logo.svg'


export const Navigation = () => {
  return (
    <Router>
      <div className="main-layout">
        <nav>
          <img src={logo} alt="React Logo" />
          <ul>
            <li>
              <NavLink to="/register" className={({ isActive }) => isActive ? 'nav-active' : ''}>Register Page</NavLink>
            </li>

            <li>
              <NavLink to="/register-formik" className={({ isActive }) => isActive ? 'nav-active' : ''}>Register Formik Page</NavLink>
            </li>

            <li>
              <NavLink to="/formik-basic" className={({ isActive }) => isActive ? 'nav-active' : ''}>Formik Basic</NavLink>
            </li>
            <li>
              <NavLink to="/formik-yup" className={({ isActive }) => isActive ? 'nav-active' : ''}>Formik Yup</NavLink>
            </li>
            <li>
              <NavLink to="/formik-components" className={({ isActive }) => isActive ? 'nav-active' : ''}>Formik Yup Components</NavLink>
            </li>
             <li>
              <NavLink to="/formik-abstract" className={({ isActive }) => isActive ? 'nav-active' : ''}>Formik Yup Abstract</NavLink>
            </li>
            <li>
              <NavLink to="/dynamic-form" className={({ isActive }) => isActive ? 'nav-active' : ''}>Formik Dynamic Form</NavLink>
            </li>
            <li>
              <NavLink to="/users" className={({ isActive }) => isActive ? 'nav-active' : ''}>Users</NavLink>
            </li>
          </ul>
        </nav>

        <Routes>
          <Route path="/register" element={<RegisterPage/>} />
          <Route path="/formik-basic" element={<FormikBasicPage />} />
          <Route path="/formik-yup" element={<FormikYupPage />} />
          <Route path="/formik-components" element={<FormikYupComponents/>} />
          <Route path="/formik-abstract" element={<FormikYupAbstract/>} />
          <Route path="/register-formik" element={<RegisterFormikPage/>} />
          <Route path="/dynamic-form" element={<DynamicForm/>} />
          <Route path="/users" element={<h1>Users</h1>} />
          <Route path="/" element={<h1>Home</h1>} />
        </Routes>
      </div>
    </Router>
  )
}
