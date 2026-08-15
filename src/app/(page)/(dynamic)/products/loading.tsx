import React from "react";
import "./loading.css";
async function loading() {
  const cards = [];
  for (let i = 0; i < 12; i++) {
    cards.push(<div className="cards" key={i}></div>);
  }
  return (
    <>
      <div className="all-cards">{cards}</div>
    </>
  );
}

export default loading;
