async function fetchData(params) {
    const data = await fetch('https://dattebayo-api.onrender.com/characters')
    const characters = await data.json()
    const array = characters.characters
    let tbody = document.querySelector("tbody")
    array.map((character) => {
        let tr = document.createElement("tr")
        tr.innerHTML = `
        <td>${character.name}</td>
        <td>${character.debut.manga}</td>
        <td><img src="${character.images[0]}"></td>
        <td>${character.family.father}</td>
        <td>${character.personal.sex}</td>

        `
        tbody.appendChild(tr)
    })
}
fetchData()