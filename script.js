const btnBuscar = document.getElementById("btnBuscar");
const dataPokemon = document.getElementById("dataPokemon");
const ingresarPokemon = document.getElementById("ingresarPokemon");

btnBuscar.addEventListener("click", () => {
   const pokemonName = ingresarPokemon.value
    if (pokemonName === "") {
        dataPokemon.textContent = "Porfavor, Ingrese un nombre pokemon";
        return;
    } else {
      getDatePokemon(pokemonName);
      ingresarPokemon.value = ""
        
    }
});

async function getDatePokemon(pokemonName) {
    try {
        let api = `https://pokeapi.co/api/v2/pokemon/${pokemonName.toLowerCase()}`;
        const response = await fetch(api);

        if (!response.ok) {
            throw new Error("No se encontro ningun pokemon");
        }
        const data = await response.json();

        console.log(data)
        dataPokemon.innerHTML = "";

        let pokemonImg = document.getElementById("img");
        pokemonImg.src = data.sprites.front_default;
        pokemonImg.alt = data.name;
        pokemonImg.style.border = "2px solid #000"
        pokemonImg.style.padding = "20px"
        pokemonImg.style.borderRadius = "25px"

        let infopokemon = document.getElementById("dataPokemon");
        infopokemon.textContent = data.name;
        

        let pokemoType = document.getElementById("tipoPokemon");
        pokemoType.textContent = data.types[0].type.name

        let pokemonhabilidad = document.getElementById("pokemonHabilidad")
        pokemonhabilidad.textContent = data.abilities[0].ability.name

        let pokemonPeso = document.getElementById("pokemonPeso")
        pokemonPeso.textContent = data.weight /10
        
        
        
        

    } catch (error) {
        dataPokemon.textContent = `Error: ${error.message}`;
        console.error("Error al obtener los datos", error);
    }
}
