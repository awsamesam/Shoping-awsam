import Image from "next/image";

import "@/app/(page)/(dynamic)/products/[ProductID]/productID.css";


export async function generateMetadata({ params }:{params:Promise<{ProductID:string}>}) {
  const { ProductID } = await params;
  const res = await fetch(`https://dummyjson.com/products/${ProductID}`, {
    cache: "no-store",
  });
  const data = await res.json();
  return {
    title: data.title,
    description: data.description,
  };
}
async function ProductID({ params }:{params:Promise<{ProductID:string}>}) {
  const { ProductID } = await params;
  const res = await fetch(`https://dummyjson.com/products/${ProductID}`, {
    cache: "no-store",
  });
  const data = await res.json();

  return (
    <>
      <div className="one-product">
        <h1>{data.title}</h1>
        <p>{data.description}</p>
        <div className="img1">
          <Image
            className="img"
            src={data.images[0]}
            alt={data.title}
            width={200}
            height={1200}
          />
        </div>
        <div className="imges">
          {data?.images?.map((item:string, index:number) => {
            return (
              <Image
                src={item}
                alt={data?.title}
                key={index}
                width={200}
                height={200}
              />
            );
          })}
        </div>
        <p>
          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Facere porro
          vitae eligendi hic dolor ipsa officia sunt veritatis harum quibusdam.
          Quisquam ducimus nisi ipsam excepturi ex vel perspiciatis aliquid
          nemo, deleniti facere magnam eos aut harum! Vero odit eos officia!
        </p>
      </div>
    </>
  );
}

export default ProductID;
