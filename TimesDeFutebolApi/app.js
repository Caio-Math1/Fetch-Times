async function fetchData(params) {
    const data = await fetch('https://69604f9ce7aa517cb795b956.mockapi.io/Times')
    const characters = await data.json()
    const array = characters
    let tbody = document.querySelector("tbody")
    characters.map((character) => {
        let tr = document.createElement("tr")
        tr.innerHTML = `
        <td>${character.name}</td>
        <td>${character.country}</td>
        <td>${character.city}</td>
        <td>${character.founded}</td>
        <td>${character.stadium}</td>
        <td>${character.titles}</td>
        <td><img src="${character.image}"></td>

        `
        tbody.appendChild(tr)
    })
}
fetchData()