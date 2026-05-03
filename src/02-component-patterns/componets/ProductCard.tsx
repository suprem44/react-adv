
import { useProduct } from '../hooks/useProduct'
import { createContext } from 'react'
import styles from '../styles/styles.module.css'
import { ProductCardProps, ProductContextProp } from '../interfaces/interfaces'
import { ProductTitle,ProductImage,ProductButtons } from '.'



export const ProductContext = createContext({} as ProductContextProp)
const { Provider } = ProductContext;




export const ProductCard = ({ product ,children }:ProductCardProps) => {

  const {counter,increaseBy} = useProduct()

  return (
    <Provider value={{
      counter,
      increaseBy,
      product
    }}>
         <div className={ styles.productCard }>
          { children }
          {/* <img className={styles.productImg} src={noImg} alt="Coffe Mug"/> */}

          {/* <ProductImage />

          <ProductTitle title={product.title}/>

          <ProductButtons increaseBy={increaseBy} counter={counter} /> */}
        </div>
    </Provider>


  )
}

ProductCard.Title =   ProductTitle;
ProductCard.Image =   ProductImage;
ProductCard.Buttons = ProductButtons;