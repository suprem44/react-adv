import { Formik, Form } from "formik";
import * as Yup from "yup";

import {MyTextInput, MyCheckbox, MySelect} from '../components/'

import "../styles/styles.css";


export const FormikYupAbstract = () => {
  

  return (
    <div>
      
      <h1>Formik Yup Abstract</h1>
      
      <Formik
          initialValues={{
              firstName: "",
              lastName: "",
              email: "",
              terms:false,
              jobType: ""
          }}
          onSubmit={(values)=>{
            console.log(values)
          }}
          validationSchema={Yup.object({
              firstName: Yup.string()
                .max(15, "Debe de tener. 15. caracteres o menos")
                .required("Requerido"),
              lastName: Yup.string()
                .max(15, "Debe de tener. 15. caracteres o menos")
                .required("Requerido"),
              email: Yup.string()
                .email("El correo no tiene formato valido")
                .required("Requerido"),
              terms: Yup.boolean()
                .oneOf([true], "Debe aceptar las condiciones"),
              jobType: Yup.string()
                .notOneOf(['it-jr'],"Esta opcion no esta permitida")
                .required("Debe elegir una opcion")
          })}
      >
        {
          ({values}) => (

            <Form>

                <MyTextInput 
                    label="First Name" 
                    name="firstName" 
                    placeholder="Emilianini"
                />

                <MyTextInput 
                    label="Last Name" 
                    name="lastName" 
                    placeholder="Emilianini"
                />

                <MyTextInput 
                    label="Email" 
                    name="email" 
                    placeholder="emilianini@gmail.com"
                />

                <MySelect name="jobType" as="select" label="jobType">
                  <option value="">Pick something</option>
                  <option value="developer">Developer</option>
                  <option value="designer">Designer</option>
                  <option value="it-senior">IT Senior</option>
                  <option value="it-jr">IT Junior</option>
                </MySelect>

                <MyCheckbox label="Terms & Conditions" name="terms"/>

                <button type="submit">Submit</button>
                <code>{JSON.stringify(values, null, 5)}</code>
            </Form>

          )
        }

      </Formik>
      



     

    </div>
  );
};
