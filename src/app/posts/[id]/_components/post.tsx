import { PostProps } from "../../page"

export async function PostInfo({ id }: { id: string }) {

  await new Promise(resolve => {
    setTimeout(() => {
      resolve(true)
    }, 4000)
  })

  const response = await fetch('https://jsonplaceholder.typicode.com/posts/' + id)
  const data: PostProps = await response.json()

  return (
    <div>
      <h2>{data.title}</h2>
      <p>{data.body}</p>
    </div>
  )
}