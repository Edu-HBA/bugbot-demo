export async function GET() {
      //simular bug falta manejo de error y posible undefined
    const res = await fetch("https://jsonplaceholder.typicode.com/users/1")
    const data = await res.json()
    const username = data.username.toUpperCase()
    return new Response(JSON.stringify({ username }))
  }
  