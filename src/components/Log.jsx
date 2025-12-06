export default function Log({ turns }) {
  return (
    <section id="log">
      <h2>Game Log</h2>
      <ol>
        {turns.map((turn, index) => {
          const { square, player } = turn;
          return (
            <li key={index}>
              Player {player} placed on row {square.row + 1}, column{" "}
              {square.col + 1}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
