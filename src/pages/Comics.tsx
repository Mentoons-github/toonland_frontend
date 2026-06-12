import BackButton from "../components/BackButton";

const Comics = () => {
  return (
    <div className="relative">
      <BackButton />
      <div className="h-screen">
        <img
          src="/Comics/Stella Bella.png"
          alt=""
          className=" h-full object-cover"
        />
      </div>
    </div>
  );
};

export default Comics;
