import { useContext } from "react";
import { ProductContext } from "./ProductCard";
import  noImg  from '../assets/no-image.jpg'
import styles from '../styles/styles.module.css'

export interface Props {
  img?: string;
  className?: string;
  style?: React.CSSProperties
}


export const ProductImage = ({img, className,style}:Props) =>  {

  const { product } = useContext(ProductContext)

  let showImg: string  = img || product.img || noImg;


  // if( img ){
  //     showImg = img
  // }else if( product.img ){
  //   showImg = product.img
  // }else{
  //   showImg = noImg
  // }


  return (
    <img
        className={`${styles.productImg} ${className}`} 
        style={style}
         src={ showImg} 
         alt="Coffe Mug"/>
  )

}