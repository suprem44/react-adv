
import { useProduct } from '../hooks/useProduct'
import { createContext } from 'react'
import styles from '../styles/styles.module.css'
import { Product, ProductContextProp, onChangeArgs } from '../interfaces/interfaces';



export const ProductContext = createContext({} as ProductContextProp)
const { Provider } = ProductContext;

export interface Props {
  product: Product
  children?: React.ReactElement | React.ReactElement[],
  className?: string
  style?: React.CSSProperties
  onChange?: (args : onChangeArgs)=> void;
  value?: number

}



export const ProductCard = ({ product ,children , className, style , onChange , value }:Props) => {

  const {counter,increaseBy} = useProduct({ onChange , product , value})

  return (
    <Provider value={{
      counter,
      increaseBy,
      product
    }}>
         <div className={ `${ styles.productCard } ${ className }` }
              style={style}
         >
          { children }
        </div>
    </Provider>


  )
}
