import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import "../styles/styles.css";

export const FormikYupComponents = () => {
  

  return (
    <div>
      
      <h1>Formik Yup Components</h1>
      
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
                <label htmlFor="firstName">Fist Name</label>
                <Field name="firstName" type="text"/>
                <ErrorMessage name="firstName" component="span" />

                <label htmlFor="lastName">Fist Name</label>
                <Field name="lastName" type="text"/>
                <ErrorMessage name="lastName" component="span"/>

                <label htmlFor="email">Email</label>
                <Field name="email" type="text"/>
                <ErrorMessage name="email" component="span" />

                <label htmlFor="jobType">Job Type</label>
                <Field name="jobType" as="select">
                  <option value="">Pick something</option>
                  <option value="developer">Developer</option>
                  <option value="designer">Designer</option>
                  <option value="it-senior">IT Senior</option>
                  <option value="it-jr">IT Junior</option>
                </Field>
                <ErrorMessage name="jobType" component="span" />

                <label>
                      Terms              
                      <Field name="terms" type="checkbox"/>
                </label>
                <ErrorMessage name="terms" component="span" />

                <button type="submit">Submit</button>
                <code>{JSON.stringify(values, null, 5)}</code>
            </Form>

          )
        }

      </Formik>
      



     

    </div>
  );
};
