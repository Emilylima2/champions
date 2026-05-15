import { PlayerModel } from "../models/player-model";
import { StatisticsModel } from "../models/statistics-model";

const playersDatabase: PlayerModel[] = [
  {
    id: 1,
    name: "Lionel Messi",
    club: "Paris Saint-Germain",
    nationality: "Argentina",
    position: "Forward",
    statistics: {
      Overall: 93,
      Pace: 85,
      Shooting: 94,
      Passing: 91,
      Dribbling: 95,
      Defending: 38,
      Physical: 65,
    },
  },
  {
    id: 2,
    name: "Cristiano Ronaldo",
    club: "Manchester United",
    nationality: "Portugal",
    position: "Forward",
    statistics: {
      Overall: 92,
      Pace: 89,
      Shooting: 93,
      Passing: 82,
      Dribbling: 88,
      Defending: 35,
      Physical: 78,
    },
  },
  {
    id: 3,
    name: "Robert Lewandowski",
    club: "Bayern Munich",
    nationality: "Poland",
    position: "Forward",
    statistics: {
      Overall: 91,
      Pace: 80,
      Shooting: 92,
      Passing: 78,
      Dribbling: 83,
      Defending: 40,
      Physical: 84,
    },
  },
];

export const getAllPlayers = async (): Promise<PlayerModel[]> => {
  return playersDatabase;
};

export const getPlayerById = async (
  id: number
): Promise<PlayerModel | undefined> => {
  return playersDatabase.find((player) => player.id === id);
};

export const addPlayer = async (player: PlayerModel) => {
  playersDatabase.push(player);
};

export const removePlayer = async (id: number) => {
  const playerIndex = playersDatabase.findIndex(
    (player) => player.id === id
  );

  if (playerIndex !== -1) {
    playersDatabase.splice(playerIndex, 1);
    return true;
  }

  return false;
};

export const updatePlayerStatistics = async (
  id: number,
  updatedStatistics: StatisticsModel
): Promise<PlayerModel> => {
  const playerIndex = playersDatabase.findIndex(
    (player) => player.id === id
  );

  if (playerIndex !== -1) {
    playersDatabase[playerIndex].statistics = updatedStatistics;
  }

  return playersDatabase[playerIndex];
};