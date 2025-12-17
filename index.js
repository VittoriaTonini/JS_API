async function getPokemon(name) {
  try {
    let response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);

    if (!response.ok) {
      throw new Error(`Pokemon non trovato ${name}`);
    }

    let pokemon = await response.json();
    console.log(pokemon);
    console.log(JSON.stringify(pokemon, null, 2)); //serve per visualizzare in modo più leggibile il risultato in console


    const container = document.getElementById("pokemon");

    container.innerHTML = `
          <h2>${pokemon.name.toUpperCase()}</h2>
          <p>ID: ${pokemon.id}</p>
          <p>Tipo: ${pokemon.types.map(t => t.type.name).join(", ")}</p>
          <img src="${pokemon.sprites.front_default}" alt="${pokemon.name}">
          <p>Abilità: ${pokemon.abilities.map(a => a.ability.name).join(", ")}</p>
        `;

  } catch (error) {
    console.error("Errore nel caricare il pokemon", error);
  }
}

getPokemon("charizard");