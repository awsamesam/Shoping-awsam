"use client";


import Image from "next/image";
import Link from "next/link";
type Item={
  title:string;
  description:string;
  id:number;
  images:string[];
}
function ProductCard({ item }:{item:Item}) {
  return (
    <Link href={`/products/${item.id}`}>

      <div 
        style={{ maxWidth: 345 }}
        className="phone-card"
      >

        <Image
          src={item.images[0]}
          alt={item.title}
          width={300}
          height={250}
          className="phone-image"
        />

        <div className="description">

          <h3>
            {item.title}
          </h3>

          <p>
            {item.description}
          </p>

        </div>

      </div>

    </Link>
  );
}

export default ProductCard;