import { LettersState } from "../../types/letterTypes";

const mockList: LettersState = {
  letters: [
    {
      id: "6385cd4f2557ea987e2dbcd7",
      title: "First letter",
      image:
        "https://m1.paperblog.com/i/647/6472849/banff-springs-hotel-hotel-lujo-el-parque-naci-L-MZt6ft.jpeg",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
      location: "Banff, Alberta. Canada",
    },

    {
      id: "6388c0b82557ea987e2dbcdd",
      title: "Vancity",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/thumb/5/57/Concord_Pacific_Master_Plan_Area.jpg/1280px-Concord_Pacific_Master_Plan_Area.jpg",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
      location: "Vancouver, British Columbia, Canada",
    },
  ],
  currentLetter: {
    id: "",
    description: "",
    image: "",
    location: "",
    title: "",
  },
};
export default mockList;
