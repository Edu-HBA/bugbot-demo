export async function GET() {
  try {
    // Proper error handling for fetch request
    const res = await fetch("https://jsonplaceholder.typicode.com/users/1");
    
    // Check if the response is ok
    if (!res.ok) {
      return new Response(
        JSON.stringify({ error: "Failed to fetch user data" }), 
        { status: res.status, headers: { "Content-Type": "application/json" } }
      );
    }
    
    const data = await res.json();
    
    // Validate that data exists and has the expected structure
    if (!data || !data.username) {
      return new Response(
        JSON.stringify({ error: "Invalid user data received" }), 
        { status: 500, headers: { "Content-Type": "application/json" } }
      );
    }
    
    // Safe access to username with null/undefined checks
    const username = data.username.toUpperCase();
    
    return new Response(
      JSON.stringify({ username }), 
      { headers: { "Content-Type": "application/json" } }
    );
  } catch (error) {
    // Catch any network errors or JSON parsing errors
    console.error("Error fetching user data:", error);
    return new Response(
      JSON.stringify({ error: "Internal server error" }), 
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}