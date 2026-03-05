'use client'
// AQUI POSSO USAR OS COMPONENTES DO REACT
// AQUI A TELA PISCA
// TEM EFEITO DE REATIVIDADE

import { useEffect, useState } from "react";

export default function Teste() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((response) => response.json())
      .then((data) => setPosts(data));
  }, []);

  return (
    <div>
      <h1 className="text-center mt-5 mb-2 font-bold text-3xl">Página Client</h1>

      <div className="flex flex-col gap-4 mx-2">
        {posts.map((post: any) => (
          <div className="bg-gray-200 p-4 rounded-md" key={post.id}>
            <h2 className="font-bold">{post.title}</h2>
            <p>{post.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}