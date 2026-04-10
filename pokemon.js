const form = document.getElementById('form')
const baseUrl = 'https://pokeapi.co/api/v2/pokemon/'
const searchInput = document.getElementById('search')
const display = document.getElementById('display')


const formSubmit = (event) => {
    event.preventDefault()

    const pokemon = searchInput.value.trim()
    getData(pokemon)

}


// function that fetches the pokemon data from the api url

const getData = (pokemon) => {
    const url = baseUrl + pokemon 

    // try{
    //     fetch(url)
    //     .then(res => {
    //         if(res.ok === false){
    //             throw new Error(res.status)
    //         }
    //         return res.json()
    // })
    //     .then(data => console.log(data))
    // }
    // catch{
    //    console.error(err)
    // }


fetch(url)
.then(res => {
    if(res.ok === false){
        throw new Error('pokemon not found')
    }
    return res.json()
})
.then(data => console.log(data))
.then(err => console.error(err))

}
