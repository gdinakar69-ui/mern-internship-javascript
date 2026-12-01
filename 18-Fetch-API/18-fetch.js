// Task 1 and Task 2: Fetch users and display them

const status = document.getElementById("status");
const userList = document.getElementById("userList");

async function fetchUsers() {

    status.textContent = "Loading...";

    try {

        const response = await fetch("https://jsonplaceholder.typicode.com/users");

        if (!response.ok) {
            throw new Error("Failed to fetch users");
        }

        const users = await response.json();

        status.textContent = "Users loaded successfully!";

        users.forEach(user => {

            const li = document.createElement("li");

            li.textContent = user.name;

            userList.appendChild(li);

        });

    } catch (error) {

        status.textContent = "Error: " + error.message;

    }

}

fetchUsers();


// Task 3: Send PATCH request to update a post title

async function updatePost() {

    const patchStatus = document.getElementById("patchStatus");

    try {

        const response = await fetch(
            "https://jsonplaceholder.typicode.com/posts/1",
            {
                method: "PATCH",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    title: "Updated JavaScript Post"
                })
            }
        );

        if (!response.ok) {
            throw new Error("Failed to update post");
        }

        const updatedPost = await response.json();

        console.log("Updated Post:", updatedPost);

        patchStatus.textContent = "Post title updated successfully!";

    } catch (error) {

        patchStatus.textContent = "Error: " + error.message;

    }

}

updatePost();