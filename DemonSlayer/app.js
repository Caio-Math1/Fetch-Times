async function fetchData(params) {
    const data = await fetch('https://corsproxy.io/?https://www.demonslayer-api.com/api/v1/characters')
const characters = await data.json()
const array = characters.content
    let tbody = document.querySelector("tbody")
    array.map((character) => {
        let tr = document.createElement("tr")
        tr.innerHTML = `
        <td>${character.name}</td>
        <td>${character.age}</td>
        <td>${character.gender}</td>
        <td>${character.race}</td>
        <td><img src="${character.img}"></td>
        `
        tbody.appendChild(tr)
    })


}
fetchData()