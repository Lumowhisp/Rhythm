import listIcon from "../assets/Icons/list.png";
import doubleLeft from "../assets/Icons/Doubleleft.png";
import doubleRight from "../assets/Icons/Doubleright.png";
import playIcon from "../assets/Icons/play.png";
import pauseIcon from "../assets/Icons/pause.png";
import shuffleIcon from "../assets/Icons/shuffle.png";
import { useState } from "react";

const MusicControl = () => {
  const [isPlaying, setisPlaying] = useState(false);
  const handlePlay = () => {
    setisPlaying((prev) => !prev);
  };

  const controls = [
    {
      id: "list",
      icons: listIcon,
    },
    {
      id: "doubleleft",
      icons: doubleLeft,
    },
    {
      id: "play",
      icons: isPlaying ? pauseIcon : playIcon,
    },
    {
      id: "doubleright",
      icons: doubleRight,
    },
    {
      id: "shuffle",
      icons: shuffleIcon,
    },
  ];
  return (
    <div className="flex gap-6 mt-10">
      {controls.map((control) => (
        <img
          className="w-10 transition-transform duration-500 hover:scale-120"
          src={control.icons}
          alt={control.id}
          key={control.id}
          onClick={control.id === "play" ? handlePlay : undefined}
        />
      ))}
    </div>
  );
};
export default MusicControl;
