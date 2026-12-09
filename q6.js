async function fetchUserName() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users/1");
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const user = await response.json();
    console.log(`Name: ${user.name}`);
  } catch (error) {
    console.error("Unable to fetch the user's name:", error.message);
  }
}

fetchUserName();
