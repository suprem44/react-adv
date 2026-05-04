import { useState } from "react"
import { onChangeArgs, ProductInCart } from "../interfaces/interfaces";

export const useShoppingCart = () => {

    const [shoppingCart , setShoppingCart] = useState<{[key:string]:ProductInCart}>({})

    const onProductCountChange = ( { product , count } : onChangeArgs) => {

      setShoppingCart((oldShoppingCart) => {

        const productInCart: ProductInCart = oldShoppingCart[product.id] || {...product , count :0 }

        if( Math.max( productInCart.count + count, 0) > 0){
            //productInCart.count = productInCart.count + count;
            return {
              ...oldShoppingCart,
              [product.id] : {
                ...productInCart,
                count : productInCart.count + count
              }
            }
        }

        const { [product.id]: _ , ...rest } = oldShoppingCart
        return rest 

        // se borra el producto


      //   if(count === 0){
      //     const { [product.id]: _ , ...rest } = oldShoppingCart
      //     return rest 
      //   }

      //   return {
      //     ...oldShoppingCart,
      //     [product.id] : {...product, count}
      //   }
      // })
      
    })
  } 

  return {
    onProductCountChange,
    shoppingCart
  }

}
