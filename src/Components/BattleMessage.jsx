function BattleMessage({ gameStatus }) {
  let message = "Battle in progress...";
  let statusClass = "battle-message active-message";

  if (gameStatus === "win") {
    message = "Victory! Enemy ship destroyed.";
    statusClass = "battle-message win-message";
  } else if (gameStatus === "lose") {
    message = "Defeat! Your ship has fallen.";
    statusClass = "battle-message lose-message";
  } else if (gameStatus === "draw") {
    message = "Draw! Both ships were destroyed.";
    statusClass = "battle-message draw-message";
  }

  return <p className={statusClass}>{message}</p>;
}

export default BattleMessage;