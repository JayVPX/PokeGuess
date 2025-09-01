import { useEffect, useState } from "react";
import { useLocation } from "react-router";
import axios from "axios";

export interface PkmData {
  id?: number;
  imagem?: string;
  geracao?: string;
  nome?: string;
  tipo1?: string;
  tipo2?: string;
  cor?: string;
  habitat?: string;
  peso?: string;
  altura?: string;
}

interface GuessRender {
  guessed: PkmData;
  random: PkmData | undefined;
  colors: Record<string, string>;
}

export function GamingModel() {
  const [guessPkm, setGuessPkm] = useState<string>("");
  const [randomPokemonData, setRandomPokemonData] = useState<PkmData>();
  const [isCorrect, setIsCorrect] = useState<boolean>(false);
  const [openVictory, setOpenVictory] = useState<boolean>(false);
  const [trys, setTrys] = useState<number>(0);
  const [guesses, setGuesses] = useState<GuessRender[]>([]);
  const location = useLocation();
  const { limit } = location.state as { limit: number };

  const columns = [
    "Pokémon",
    "Tipo 1",
    "Tipo 2",
    "Habitat",
    "Cor",
    "Geração",
    "Altura",
    "Peso",
  ];

  //Chamada dos dados do pokémon aleatório
  useEffect(() => {
    async function getRandomPkm() {
      try {
        const getRandomPkmId = Math.floor(Math.random() * limit) + 1;

        // 1º Request
        const { data: pokemon } = await axios.get(
          `https://pokeapi.co/api/v2/pokemon/${getRandomPkmId}`
        );

        // 2º Request
        const { data: species } = await axios.get(
          `https://pokeapi.co/api/v2/pokemon-species/${getRandomPkmId}/`
        );

        //Montagem do object
        const sendData: PkmData = {
          id: pokemon.id,
          imagem:
            pokemon?.sprites?.versions?.["generation-v"]?.["black-white"]
              ?.animated?.front_default || pokemon?.sprites?.front_default,
          geracao: species.generation.name,
          nome: pokemon.name,
          tipo1: pokemon.types[0].type.name,
          tipo2: pokemon.types[1]?.type.name || "não tem",
          cor: species.color.name,
          habitat: species.habitat?.name,
          peso: `${pokemon.weight / 10} kg`,
          altura: `${pokemon.height * 10} cm`,
        };

        setRandomPokemonData(sendData);
      } catch (Error: any) {
        console.log("Ocorreu um erro ao buscar pokemon");
      }
    }

    getRandomPkm();
  }, [limit]);

  //Calculo para abrir o modal de vitória após acerto
  useEffect(() => {
    if (isCorrect && guesses.length > 0) {
      const duration = 0.4;
      const lastDelay = 3.4;
      const totalTime = lastDelay + duration;

      const timer = setTimeout(() => {
        setOpenVictory(true); // abre o modal
      }, totalTime * 1000);

      return () => clearTimeout(timer);
    }
  }, [isCorrect, guesses]);

  //Função chamada ao enviar palpite
  async function getGuessAndRenderPkm(randomPkm: PkmData | undefined) {
    try {
      //1º Request
      const { data: guessPokemon } = await axios.get(
        `https://pokeapi.co/api/v2/pokemon/${guessPkm}`
      );

      //2º Request
      const { data: guessSpecies } = await axios.get(
        `https://pokeapi.co/api/v2/pokemon-species/${guessPkm}/`
      );

      //Montagem do object
      const guessPokemonData: PkmData = {
        id: guessPokemon.id,
        imagem:
          guessPokemon?.sprites?.versions?.["generation-v"]?.["black-white"]
            ?.animated?.front_default || guessPokemon?.sprites?.front_default,
        geracao: guessSpecies.generation.name,
        nome: guessPokemon.name,
        tipo1: guessPokemon.types[0].type.name,
        tipo2: guessPokemon.types[1]?.type.name || "não tem",
        cor: guessSpecies.color.name,
        habitat: guessSpecies.habitat?.name || "desconhecido",
        peso: `${guessPokemon.weight / 10} kg`,
        altura: `${guessPokemon.height * 10} cm`,
      };

      //Comparação dos atributos
      const colors = {
        tipo1: guessPokemonData.tipo1 === randomPkm?.tipo1 ? "green" : "red",
        tipo2: guessPokemonData.tipo2 === randomPkm?.tipo2 ? "green" : "red",
        habitat:
          guessPokemonData.habitat === randomPkm?.habitat ? "green" : "red",
        cor: guessPokemonData.cor === randomPkm?.cor ? "green" : "red",
        geracao:
          guessPokemonData.geracao === randomPkm?.geracao ? "green" : "red",
        altura: guessPokemonData.altura === randomPkm?.altura ? "green" : "red",
        peso: guessPokemonData.peso === randomPkm?.peso ? "green" : "red",
      };

      setGuesses((prev) => [
        { guessed: guessPokemonData, random: randomPkm, colors },
        ...prev,
      ]);

      if (guessPokemonData.id === randomPkm?.id) {
        setIsCorrect(true);
      }

      setGuessPkm("");
      setTrys(trys + 1);
    } catch (Error: any) {
      console.log("Ocorreu um erro: ", Error);
    }
  }

  console.log("Tentativas: ", trys);
  console.log(randomPokemonData);

  return {
    guessPkm,
    randomPokemonData,
    setGuessPkm,
    getGuessAndRenderPkm,
    guesses,
    columns,
    isCorrect,
    openVictory,
    setOpenVictory,
    trys,
  };
}
