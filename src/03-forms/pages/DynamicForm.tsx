import { Form, Formik } from "formik";
import * as Yup from 'yup';
import { MySelect, MyTextInput } from "../components";


import formJson from "../data/custom-form.json";

const initialValues:  { [key: string]: any } = {};
const requiredFields: { [key:string]: any }  = {}; 

for (const input of formJson) {

    initialValues[input.name] = input.value;
    if( !input.validations ) continue;

    let schema = Yup.string()

    for( const rule of input.validations){

       if( rule.type === 'required'){
         schema = schema.required('Campo requerido')
       }

       if(rule.type === 'minLength'){
          schema = schema.min( (rule as any).value || 2, `Minimo de ${(rule as any).value || 2}`)
       }

       if(rule.type === 'email'){
          schema = schema.email('Formato incorrecto')
       }


    }
    requiredFields[input.name] = schema
}

const validationSchema = Yup.object({...requiredFields})

export const DynamicForm = () => {
  return (
    <div>
      <h1>Dynamic Form</h1>

      <Formik
        initialValues={initialValues}
        onSubmit={(values) => {
          console.log(values);
        }}
        validationSchema={validationSchema}
      >
        {() => (
          <Form noValidate>
            {formJson.map(({ type, label, name, placeholder, options }) => {
              
              if(type === 'input' || type === 'password' || type === 'email'){
                 return (
                  <MyTextInput
                    key={name}
                    type={type as any}
                    label={label}
                    name={name}
                    placeholder={placeholder}
                  />
                )
              } else if ( type === 'select'){
              
                return (
                  <MySelect key={name} label={label} name={name} >
                    
                      <option value="">Select an option</option>
                      {
                         options!.map(( opt ) => (
                          <option key={opt.id} value={opt.id}>{opt.label}</option>
                       ))
                      }
                  </MySelect>
                 )

              }
             
            })}
            <button type="submit">Create</button>
          </Form>
        )}
      </Formik>
    </div>
  );
};
