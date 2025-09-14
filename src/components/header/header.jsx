"use client";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { Menu, Dropdown, Button } from "antd";
const Header = () => {
  const menu = (
    <Menu>
      <Link href={"/"}>
        <Menu.Item key="1">Apartments in Dubai</Menu.Item>
      </Link>
      <Link href={"/services"}>
        <Menu.Item key="2">Services</Menu.Item>
      </Link>
      <Link href={"/blog"}>
        <Menu.Item key="3">Blog</Menu.Item>
      </Link>
    </Menu>
  );

  return (
    <header className="bg-[#272727] py-[15px]">
      <div className="w-[90%] mx-auto flex text-center items-center gap-[10px]">
        <Image src="/Logo.png" width={184} height={63} alt="Company Logo" />
        <Dropdown overlay={menu} trigger={["click"]}>
          <Button type="link">BUY</Button>
        </Dropdown>
      <Link href={"/contact"}>
      <p className="text-blue-400">Contact</p>
      </Link>
      <Link href={"/todo"}>
      <p className="text-blue-400">Todo List</p>
      </Link>
      </div>
    </header>
  );
};

export default Header;
