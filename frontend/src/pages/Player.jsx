import MusicControl from "../components/musiccontrol";

const Player = () => {
  return (
    <>
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#02021a]">
        <div>
          <img className="object-cover rounded-2xl shadow-blue-200 shadow"src="sunflower.webp" />
        </div>
        <div>
            <MusicControl/>
        </div>

      </div>
    </>
  );
};
export default Player;
