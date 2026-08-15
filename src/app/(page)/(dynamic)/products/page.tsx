
import "@/app/(page)/(dynamic)/products/products.css";
//react

import ProductCard from "./ProductCard";
import { log } from "console";
export const metadata = {
 title:"Store-smartphones",
 description:"Browse our wide collection of high-quality products including smartphones and electronics"
}
type Item={
  title:string;
  description:string;
  id:number;
  images:string[];
}
async function Products() {
  const res=await fetch("https://dummyjson.com/products/category/smartphones")
  const data= await res.json()

  return (
    <>
        <div className="all-smartphones">

      {data?.products?.map((item:Item) => (
        // console.log("this is data",data.products);
        
        <ProductCard
          key={item.id}
          item={item}
        />
      ))}

    </div>
    </>
  );
}

export default Products;
