const Home = () => {
  function handleFile(e) {
    const file = e.target.files[0];
    if (!file) {
      console.log("File Dont exit");
      return;
    } else {
      console.log(file.name);
    }
  }
  return (
    <>
      <div className="min-h-screen flex justify-center items-center bg-[#02021a]">
        <div className="flex flex-col   items-center">
          <h1 className="text-green-300 sansation-bold text-8xl">Rhythm</h1>
          <p className="text-green-200 pt-[10px] sansation-light text-3xl">
            Where sound breathes
          </p>
          <div className="mt-5">
            <label className="rounded-xl bg-amber-100 cursor-pointer px-3 py-3  hover:bg-amber-200">
              Upload File
              <input type="file" accept="audio/*" onChange={handleFile} className="hidden" />
            </label>
          </div>
        </div>
      </div>
    </>
  );
};
export default Home;
