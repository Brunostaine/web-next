
// Metadata básico da página Home
export const metadata = {
  title: "Home - Projeto NextJS",
}

// A cada 60 segundos, a página Home irá ser revalidada
export const revalidate = 60

export default function Home() {
  return (
    <div>
      <h1>Página Home</h1>
    </div>
  )
}