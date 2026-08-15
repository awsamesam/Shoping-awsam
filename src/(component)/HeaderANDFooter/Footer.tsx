import React from "react";
import { FaFacebookF } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaTelegramPlane } from "react-icons/fa";
import { CiTwitter } from "react-icons/ci";
import { CiYoutube } from "react-icons/ci";

function Nav() {
  return (
    <>
      <div className="footer">
        <div className="left">
          <p>2023 Heaxashop. All rights reserved</p>
        </div>
        <div className="right">
          <FaFacebookF className="icon icon-FaFacebookF" />
          <FaInstagram className="icon icon-FaInstagram" />
          <FaTelegramPlane className="icon icon-FaTelegramPlane" />
          <CiTwitter className="icon icon-CiTwitter" />
          <CiYoutube className="icon icon-CiYoutube" />
          
        </div>
      </div>
    </>
  );
}

export default Nav;
