import Link from "next/link";


export interface PostProps {
  userId: number;
  id: number;
  title: string;
  body: string;
}

export const revalidate = 60;

export default async function PostsPage() {

  const response = await fetch('https://jsonplaceholder.typicode.com/posts')
  const data: PostProps[] = await response.json()
  // console.log(data)

  async function handleFetchPosts() {
    'use server'
    console.log("CLICOU...")

    const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
      cache: "force-cache",
      next: {
        revalidate: 60
      }
    })
    const data: PostProps[] = await response.json()
    console.log(data[0])
  }

  async function handleSearchPosts(formData: FormData) {
    'use server'
    const userId = formData.get('userId')

    const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${userId}`)
    const data: PostProps[] = await response.json()
    console.log(data)

    console.log("BUSCANDO... ID: ", userId)
  }

  return (
    <div>
      <h1 className="text-center mt-5 mb-2 font-bold text-3xl">Todos os posts</h1>

      <button onClick={handleFetchPosts}>
        Buscar posts
      </button>

      {/* <Button /> */}

      <form className="flex gap-2 my-4" action={handleSearchPosts}>
        <input type="text" placeholder="ID do usuario" className="border border-gray-200 p-2" name="userId" />
        <button type="submit" className="bg-blue-500 text-white p-2">Buscar</button>
      </form>

      <div className="flex flex-col gap-4 mx-2">
        {data.map((post: PostProps) => (
          <div className="bg-gray-200 p-4 rounded-md" key={post.id}>
            <h2 className="font-bold">{post.title}</h2>
            <p>{post.body}</p>
            <Link href={`/posts/${post.id}`}>Ver detalhes</Link>
          </div>
        ))}
      </div>
    </div>
  );
}