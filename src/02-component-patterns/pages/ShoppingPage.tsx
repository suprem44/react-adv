import {
  ProductCard,
  ProductButtons,
  ProductImage,
  ProductTitle,
} from "../componets";
import { products } from "../data/products";
import "../styles/custom-styles.css";



const product = products[0];

export const ShoppingPage = () => {
  return (
    <div>
      <h1>ShoppingPage</h1>
      <hr />

      <ProductCard
        product={product}
        className="bg-dark text-white"
        initialValues={{
          count: 4,
          maxCount: 10,
        }}
      >
        {
          ({ reset,increaseBy,isMaxCountReached,maxCount,counter })=> (
            <>
                <ProductImage className="custom-image"
                  style={{
                    boxShadow: "10px 10px 10px rgba(0,0,0,0.4)",
                  }}
                />
                <ProductTitle className="text-white text-bold custom-buttons" />
                <ProductButtons className="custom-buttons" />

                <button onClick={reset}> reset </button>
                {
                  !isMaxCountReached && <button onClick={()=> increaseBy(+2)}> +2 </button>
                }
                <button onClick={()=> increaseBy(-2)}> -2 </button>

                <span>{counter}-{maxCount}</span>
            </>
          )
        }
      </ProductCard>
    </div>
  );
};
