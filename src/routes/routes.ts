//import { ComponentType, JSX, lazy, LazyExoticComponent } from "react";
// import { LazyPage1 } from "../01-lazyload/pages/LazyPage1";
// import { LazyPage2 } from "../01-lazyload/pages/LazyPage2";
// import { LazyPage3 } from "../01-lazyload/pages/LazyPage3";
import { ComponentType, lazy } from "react";
import { NoLazy } from "../01-lazyload/pages/NoLazy";

//type JSXComponent = () => JSX.Element

interface Route {
    to:string,
    path:string,
    //Component: LazyExoticComponent<() => JSX.Element> | JSXComponent
    Component : ComponentType<any>;
    name:string
}


const Lazy1 = lazy(() =>
  new Promise<{ default: ComponentType<any> }>((resolve) => {
    setTimeout(() => {
      resolve(import('../01-lazyload/pages/LazyPage1'));
    }, 8000);
  })
);

const Lazy2 = lazy(() => import('../01-lazyload/pages/LazyPage2'))
//const Lazy2 = lazy(() => import('../01-lazyload/pages/LazyPage2'))
const Lazy3 = lazy(() => import('../01-lazyload/pages/LazyPage3'))
const LazyLayout = lazy(() => import('../01-lazyload/Layout/LazyLayout'))


export const routes: Route[] = [

    {   
        path: '/lazyload/*',
        to: '/lazyload',
        Component: LazyLayout,
        name: 'LazyLayout - Dash'

    },
    {   
        path: '/no-lazy',
        to: '/no-lazy/',
        Component: NoLazy,
        name: 'No Lazy'

    }


]