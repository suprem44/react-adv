
import * as Yup from 'yup';
import { Form, Formik } from 'formik';


import '../styles/styles.css'   
import { MyTextInput } from '../components';

export const RegisterFormikPage = () => {

  return (
    <div>
      <h1>Register Formik Page</h1>

      <Formik 
          initialValues={{
            name:'',
            email:'',
            password:'',
            password2:''
          }} 
          onSubmit={(values) => (
            console.log(values)
          ) } 
          validationSchema={
            Yup.object({
              name:     Yup.string()
                          .min(2,"Largo minimo es dos caracteres")
                          .max(15,"Largo maximo es de quince caracteres")
                          .required('Requerido'),
              email:    Yup.string()
                          .email("Debe ser un mail valido")
                          .required("Requerido"),
              password: Yup.string()
                           .min(6,"Largo minimo es de seis caracteres")
                           .required("Requerido"),
              password2: Yup.string()
                           .oneOf([Yup.ref('password')], 'Contraseñas deben ser iguales')
                           
            })
          }
      >
        {
          ({ handleReset })=>(
            <Form>
               <MyTextInput label="Name" name="name" />
               <MyTextInput label="Email" name="email" type="password" />
               <MyTextInput label="Password" name="password" type="password" />
               <MyTextInput label="Confirm Password" name="password2" />

               <button type="submit">Create</button>
               <button type="button" onClick={handleReset}>Reset</button>
            </Form>

          )
        }
      </Formik>
      
    </div>
      
  );
}   