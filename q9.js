async function fetchUserCompany() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users/1");
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const user = await response.json();
    console.log(`Company: ${user.company.name}`);
    console.log(`Website: ${user.website}`);
  } catch (error) {
    console.error("Unable to fetch the user's company details:", error.message);
  }
}

fetchUserCompany();
