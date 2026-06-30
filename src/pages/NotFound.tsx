import BackButton from "../components/BackButton";

const NotFound = () => {
  return (
    <div className="flex items-center justify-center bg-linear-to-r from-[#C2E5A2] via-[#4f7d3d] to-[#6BB94D]">
      <BackButton />
      <img className="h-screen" src="/common/404.png" alt="" />
    </div>
  );
};

export default NotFound;
