async function fetchUserPhone() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users/1");
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const user = await response.json();
    console.log(`Phone: ${user.phone}`);
  } catch (error) {
    console.error("Unable to fetch the user's phone number:", error.message);
  }
}

fetchUserPhone();
