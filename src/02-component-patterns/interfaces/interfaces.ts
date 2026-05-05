import React from 'react';
import {Props as ProductButtonsProps} from '../componets/ProductButtons'
import {Props as ProductCardProps} from '../componets/ProductCard'
import {Props as ProductImageProps} from '../componets/ProductImage';
import {Props as ProductTitleProps} from '../componets/ProductTitle'


export interface Product {
  id:string;
  img?:string;
  title:string;
}

export interface ProductContextProp  {
   counter : number;  
   increaseBy : (value: number) => void;
   maxCount?: number;
   product: Product;
}

export interface ProductCardHOCProps {
    ( {children ,product } : ProductCardProps) : React.ReactElement,
   Title : ( Props: ProductTitleProps) => React.ReactElement,
   Image : ( Props: ProductImageProps) => React.ReactElement
   Buttons:( Props: ProductButtonsProps ) => React.ReactElement
}

export interface onChangeArgs {
   product: Product;
   count : number
}

export interface ProductInCart extends Product {
    count : number 
}

export interface InitialValues {
   count?: number;
   maxCount?:number;
}

export interface ProductCardHandlers {
   counter : number;
   isMaxCountReached: boolean;
   maxCount?: number;
   product: Product;

   increaseBy: (value : number) => void;
   reset: () => void;

}