
const url = "https://jsonplaceholder.typicode.com/users";

const btn = document.querySelector("#btn")
btn.addEventListener("click", async ()=>{
    await getUsers();
    console.log("Button was clicked");
});

async function getUsers(){

    try{
        let res = await fetch(url);
        let data = await res.json();

        const container = document.querySelector(".users-data");
        container.innerHTML = "";
        container.style.padding = "1rem"

        console.log(res)
        console.log(data);

        for(let user of data){
            let div = document.createElement("div");
            div.classList.add("user-card");
            div.innerHTML = `
                <h3>${user.name}</h3>
                <p> <b>Email: </b>${user.email}</p>
                <p><b>City: </b>${user.address.city}</p>
            `;

            container.appendChild(div);
        }
    }
    catch(e){
        console.log("error - ", e);
        const container = document.querySelector(".users-data");
        container.innerHTML = "<h3>⚠️ Something went wrong. Please try again.</h3>";
    }
}


