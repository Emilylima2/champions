import { ClubModel } from "../models/club-model";
import fs from "fs/promises";

const teamsDatabase = [
  {
    clubId: 1,
    clubName: "Real Madrid",
  },
];

export const getAllClubs = async (): Promise<ClubModel[]> => {
  const fileContent = await fs.readFile(
    "./src/data/clubs.json",
    "utf-8"
  );

  const clubsList: ClubModel[] = JSON.parse(fileContent);

  return clubsList;
};