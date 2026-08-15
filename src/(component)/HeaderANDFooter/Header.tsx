import Link from "next/link";
import React from "react";
import "@/(component)/HeaderANDFooter/header.css";
import Button from "./Button";
type List={
  id:number;
  title:string;
  link:string
}
function Header() {
 
  const list:List[] = [
    { id: 1, title: "about", link: "/about" },
    { id: 2, title: "portfolio", link: "/portfolio" },
    { id: 3, title: "products", link: "/products" },
    { id: 4, title: "contact", link: "/contact" },
  ];
  return (
    <>
    
      <div className="header">
        <div className="left">
          <Link href={"/"}>
            {" "}
            <h1 id="head">hexashop</h1>
          </Link>
        </div>
        <div className="right">
        <Button/>
          <div className="list">
            {list.map((item) => {
              return (
                <Link href={item.link} key={item.id}>
                  <h3>{item.title}</h3>
                </Link>
              );
            })}
          </div>
          <button>logout</button>
        </div>
      </div>
    </>
  );
}

export default Header;
