const express = require('express');
const axios = require('axios');
const path = require('path');

const app = express();
const PORT = 3000;

// Servir arquivos estáticos da pasta public
app.use(express.static(path.join(__dirname, 'public')));

// Rota de API - busca dados do Pokemon na PokeAPI
app.get('/api/pokemon/:name', async (req, res) => {
    try {
        const { name } = req.params;
        const url = `https://pokeapi.co/api/v2/pokemon/${name.toLowerCase()}`;
        const response = await axios.get(url);
        const pokemon = response.data;

        const dados = {
            nome: pokemon.name,
            id: pokemon.id,
            tipos: pokemon.types.map((t) => t.type.name),
            altura: (pokemon.height / 10) + ' m',
            peso: (pokemon.weight / 10) + ' kg',
            imagem: (pokemon.sprites && pokemon.sprites.other && pokemon.sprites.other['official-artwork'])
                ? pokemon.sprites.other['official-artwork'].front_default
                : null,
            habilidades: pokemon.abilities.map((a) => a.ability.name),
        };

        return res.json(dados);
    } catch (error) {
        if (error.response && error.response.status === 404) {
            return res.status(404).json({ erro: 'Pokemon nao encontrado!' });
        }
        console.error(error.message || error);
        return res.status(500).json({ erro: 'Erro ao conectar com PokeAPI.' });
    }
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
  