import { useNavigate } from "react-router";

export function GenerationSelector() {
  const navigate = useNavigate();

  const sendToGame = (limit: number) => {
    navigate("/gaming", { state: { limit } });
  };
  return (
    <>
      <div>
        <img
          style={{ width: 500 }}
          src="/src/assets/PokeGuess-12-05-2025.png"
          alt="logo"
        />
      </div>

      <h3>Escolha até qual geração o pokémon pode ser escolhido:</h3>
      <div style={{ display: "flex", gap: 10 }}>
        <button onClick={() => sendToGame(151)}>1º Geração</button>
        <button onClick={() => sendToGame(251)}>2º Geração</button>
        <button onClick={() => sendToGame(386)}>3º Geração</button>
        <button onClick={() => sendToGame(493)}>4º Geração</button>
        <button onClick={() => sendToGame(649)}>5º Geração</button>
        <button onClick={() => sendToGame(721)}>6º Geração</button>
        <button onClick={() => sendToGame(809)}>7º Geração</button>
      </div>
    </>
  );
}
