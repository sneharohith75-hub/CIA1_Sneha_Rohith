async function fetchWithErrorHandling() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users/1");

    if (!response.ok) {
      throw new Error(`Server returned status ${response.status} ${response.statusText}`);
    }

    const user = await response.json();
    console.log("User fetched successfully:", user.name);
  } catch (error) {
    console.error("Fetch failed:", error.message);
  }
}

fetchWithErrorHandling();
