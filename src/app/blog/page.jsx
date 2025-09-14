"use client"
import Image from "next/image";
import React, { useState } from "react";

const blogPosts = [
  {
    id: 1,
    title: "Commercial property in Abu Dhabi",
    description:
      "In Dubai, the final statistics of all transactions related to real estate for the first quarter has been confirmed ...",
    image: "/blogimg.png",
  },
  {
    id: 2,
    title: "Commercial property in Abu Dhabi",
    description:
      "In Dubai, the final statistics of all transactions related to real estate for the first quarter has been confirmed ...",
    image: "/blogimg.png",
  },
  {
    id: 3,
    title: "Commercial property in Abu Dhabi",
    description:
      "In Dubai, the final statistics of all transactions related to real estate for the first quarter has been confirmed ...",
    image: "/blogimg.png",
  },
  // Добавь остальные посты сюда, если нужно
];

const Blog = () => {
  const [searchTerm, setSearchTerm] = useState("");

  // Фильтрация постов по названию или описанию
  const filteredPosts = blogPosts.filter(
    (post) =>
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-[#272727] min-h-screen py-10">
      <div className="w-[90%] max-w-[1200px] mx-auto mb-10">
        <h2 className="text-white text-4xl font-bold mb-4">Blog</h2>
        <input
          type="text"
          placeholder="Search..."
          className="w-full max-w-md p-3 rounded border border-gray-600 bg-[#1a1a1a] text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#FCD54C]"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="w-[90%] max-w-[1200px] mx-auto flex flex-wrap justify-between gap-10">
        {filteredPosts.length > 0 ? (
          filteredPosts.map(({ id, title, description, image }) => (
            <div
              key={id}
              className="w-[350px] bg-[#1a1a1a] rounded-lg overflow-hidden shadow-lg"
            >
              <Image
                src={image}
                width={350}
                height={220}
                alt={title}
                className="object-cover"
              />
              <div className="border border-[#FCD54C] p-5">
                <h3 className="text-white text-2xl font-bold">{title}</h3>
                <p className="text-[#929292] text-base my-5">{description}</p>
                <button className="py-2 px-4 rounded bg-white text-[#272727] font-semibold hover:bg-[#FCD54C] hover:text-black transition">
                  Learn more
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className="text-white text-center w-full mt-10">
            No posts found for "{searchTerm}"
          </p>
        )}
      </div>
    </div>
  );
};

export default Blog;
