import { useState } from "react";
import "./SpaceBattle.css";
import BattleHeader from "./BattleHeader";
import HealthDisplay from "./HealthDisplay";
import BattleMessage from "./BattleMessage";
import BattleControls from "./BattleControls";
import "./SpaceBattle.css";

function getRandomDamage(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function SpaceBattle({ minDamage = 1, maxDamage = 20 }) {
  const [playerHealth, setPlayerHealth] = useState(100);
  const [enemyHealth, setEnemyHealth] = useState(100);
  const [gameStatus, setGameStatus] = useState("active");

  const handleFire = () => {
    const playerDamage = getRandomDamage(minDamage, maxDamage);
    const enemyDamage = getRandomDamage(minDamage, maxDamage);

    const newPlayerHealth = Math.max(playerHealth - enemyDamage, 0);
    const newEnemyHealth = Math.max(enemyHealth - playerDamage, 0);

    setPlayerHealth(newPlayerHealth);
    setEnemyHealth(newEnemyHealth);

    if (newPlayerHealth <= 0 && newEnemyHealth <= 0) {
      setGameStatus("draw");
    } else if (newEnemyHealth <= 0) {
      setGameStatus("win");
    } else if (newPlayerHealth <= 0) {
      setGameStatus("lose");
    } else {
      setGameStatus("active");
    }
  };

  const handleRestart = () => {
    setPlayerHealth(100);
    setEnemyHealth(100);
    setGameStatus("active");
  };

  return (
    <main className="space-battle-app">
      <section className="battle-card">
        <BattleHeader />
        <HealthDisplay
          playerHealth={playerHealth}
          enemyHealth={enemyHealth}
        />
        <BattleMessage gameStatus={gameStatus} />
        <BattleControls
          gameStatus={gameStatus}
          onFire={handleFire}
          onRestart={handleRestart}
        />
      </section>
    </main>
  );
}

export default SpaceBattle;