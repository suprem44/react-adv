import { useContext } from "react";
import { ProductContext } from "./ProductCard";
import  noImg  from '../assets/no-image.jpg'
import styles from '../styles/styles.module.css'

export const ProductImage = ({img = ""}) => {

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
    <img className={styles.productImg} src={ showImg} alt="Coffe Mug"/>
  )

}