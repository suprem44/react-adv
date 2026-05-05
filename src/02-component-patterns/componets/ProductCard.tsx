
import { useProduct } from '../hooks/useProduct'
import { createContext } from 'react'
import styles from '../styles/styles.module.css'
import { InitialValues, Product, ProductCardHandlers, ProductContextProp, onChangeArgs } from '../interfaces/interfaces';



export const ProductContext = createContext({} as ProductContextProp)
const { Provider } = ProductContext;

export interface Props {
  product: Product
  children?: (args:ProductCardHandlers)=> React.ReactElement,
  //children?: React.ReactElement | React.ReactElement[],
  className?: string
  style?: React.CSSProperties
  onChange?: (args : onChangeArgs)=> void;
  value?: number;
  initialValues?: InitialValues;

}



export const ProductCard = ({ product ,children , className, style , onChange , value, initialValues }:Props) => {

  const {counter,increaseBy,maxCount,isMaxCountReaced,reset} = useProduct({ onChange , product , value, initialValues })

  return (
    <Provider value={{
      counter,
      increaseBy,
      product,
      maxCount
    }}>
         <div className={ `${ styles.productCard } ${ className }` }
              style={style}
         >
          { children?.({
            counter: counter,
            isMaxCountReached: isMaxCountReaced,
            maxCount: initialValues?.maxCount,
            product: product,
            increaseBy,
            reset
          }) }
          {/* { children('Hola Mundo') } */}
        </div>
    </Provider>


  )
}
