import { Suspense } from "react"
import { PostProps } from "../page"
import { PostInfo } from "./_components/post"

export default async function DetailPost({
  params
}: {
  params: Promise<{ id: string }>
}) {

  const { id } = await params

  // await new Promise(resolve => {
  //   setTimeout(() => {
  //     resolve(true)
  //   }, 4000)
  // })

  // const response = await fetch('https://jsonplaceholder.typicode.com/posts/' + id)
  // const data: PostProps = await response.json()

  return (
    <div>
      <h1 className="text-4xl font-bold text-center">Detalhes do post: {id}</h1>

      {/* Loading UI e Streaming */}
      <Suspense fallback={<p>Carregando...</p>}>
        <PostInfo id={id} />
      </Suspense>
    </div>
  )
}