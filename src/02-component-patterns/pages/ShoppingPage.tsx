import { ProductCard, ProductButtons, ProductImage, ProductTitle } from '../componets';
import { products } from '../data/products';
import { useShoppingCart } from '../hooks/useShoppingCart';
import '../styles/custom-styles.css'



export const ShoppingPage = () => {

  const { onProductCountChange, shoppingCart } = useShoppingCart()
    
  return (
    <div>
        <h1>ShoppingPage</h1>
      <hr />
      <div style={{
          display: 'flex',
          flexDirection: 'row',
          flexWrap:'wrap'
      }}>

        {
            products.map( ( product ) => (

              <ProductCard 
                  product={product}
                  className="bg-dark text-white"
                  key={product.id}
                  onChange = { onProductCountChange }
                  value = {shoppingCart[product.id]?.count || 0}
                >
                  <ProductImage className="custom-image" style={{
                    boxShadow: '10px 10px 10px rgba(0,0,0,0.4)'
                  }}/>
                  <ProductTitle className="text-white text-bold custom-buttons"/>
                  <ProductButtons className="custom-buttons"/>
              </ProductCard>

            ))
        }

      </div>

        <div className='shopping-cart'>
          {
            Object.entries(shoppingCart).map(([key,product]) => (
              
              <ProductCard 
                key={key}
                product={product}
                className="bg-dark text-white"
                style={{width: '100px'}}
                value={product.count}
                onChange = { onProductCountChange }

                >
                <h1>{key}</h1>
                <ProductImage className="custom-image" style={{
                    boxShadow: '10px 10px 10px rgba(0,0,0,0.4)'
                }}/>
                <ProductButtons 
                  className="custom-buttons"
                  style={{
                    display: 'flex',
                    justifyContent: 'center'
                  }}
              />
              </ProductCard>

            ))

          }


             {/* <ProductCard 
              product={product1}
              className="bg-dark text-white"
              style={{width: '100px'}}
            >
              <ProductImage className="custom-image" style={{
                 boxShadow: '10px 10px 10px rgba(0,0,0,0.4)'
              }}/>
              <ProductButtons 
                className="custom-buttons"
                style={{
                  display: 'flex',
                  justifyContent: 'center'
                }}
              
              />
             </ProductCard> */}
        </div>

        <div>
          <code>{JSON.stringify(shoppingCart,null,5)}</code>
        </div>
    </div>
  )
}
