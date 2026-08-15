import Image from "next/image";
import React from "react";
import "@/app/(page)/(statc)/home/Home.css";
import Link from "next/link";
function Homee() {
  return (
    <>
      <div className="project-home">
        <div className="left_Description">
          <h1>your best onlne shop destination!</h1>
          <p>
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Nesciunt
            quidem quam adipisci atque saepe quo soluta iste ab dignissimos nam
            molestiae, reiciendis quos? Officia expedita tempore excepturi enim
            nesciunt earum?
          </p>
          <Link href={"/products"}>
            <button>shop now</button>
          </Link>
        </div>
        <div className="right_img">
          <Image src={"/imge2.jpg"} alt="photo" width={600} height={600} />
        </div>
      </div>
    </>
  );
}

export default Homee;
