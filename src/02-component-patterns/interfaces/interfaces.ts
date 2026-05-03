
export interface ProductCardProps {
  product : Product
  children?: React.ReactElement | React.ReactElement[]
}

export interface Product {
  id:string;
  title:string;
  img?:string;
}

export interface ProductContextProp  {
   counter : number;
   increaseBy : (value: number) => void;
   product: Product;
}

export interface ProductCardHOCProps {
    ( {children ,product } : ProductCardProps) : React.ReactElement,
   Title : ({ title }: { title?: string | undefined }) => React.ReactElement,
   Image : ( {img } :{ img?: string} ) => React.ReactElement
   Buttons: () => React.ReactElement
}