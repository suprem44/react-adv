
import { useForm } from '../hooks/useForm'
import '../styles/styles.css'   

export const RegisterPage = () => {

  const {name,email,password,password2, onChance, resetForm, isValidEmail} = useForm({ name:'',
        email:'',
        password:'',
        password2:''})
  
  const onSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
     event.preventDefault()
  }

  return (
    <div>
      <h1>Register Page</h1>
      <form noValidate onSubmit={onSubmit}>
        <input type="text"
                name="name" 
                placeholder="name" 
                value={ name }
                onChange={onChance}
                className= {`${name.trim().length <= 0 && 'has-error'}`}
        />
        { name.trim().length <= 0 && <span>Este campo es necesario</span>}

        <input type="email"
               name="email"
               placeholder="email" 
               value={ email }
               onChange={onChance}
               className= {`${!isValidEmail(email) && 'has-error'}`}

        />
        { !isValidEmail(email) && <span>Email no es validoo</span>}

        <input type="password" 
               name="password"
               placeholder="Password" 
               value={ password }
               onChange={onChance}
        />
        { password.trim().length <= 0 && <span>Este campo es necesario</span>}
        { password.trim().length < 6 && password.trim().length > 0 && <span>La contraseña debe ser de 6 digitos</span>}


        <input type="password"
               name="password2"
               value={ password2 }
               placeholder="Repeat Password" 
               onChange={onChance} 
        />
        { password2.trim().length <= 0 && <span>Este campo es necesario</span>}
        { password2.trim().length > 0 && password.trim() != password2.trim()  && <span>La contraseña deben ser iguales</span>}


        <button type="submit">Create</button> 
        <button type="button" onClick={resetForm}>Reset Form</button>
      </form>
    </div>
  );
}   