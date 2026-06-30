import BackButton from "./BackButton";

const ComingSoon = () => {
  return (
    <div className="bg-linear-to-r from-[#C2E5A2] via-[#4f7d3d] to-[#6BB94D]">
      <BackButton />
      <div className="flex items-center justify-center">
        <img className="h-screen" src="/common/coming-soon.png" alt="" />
      </div>
    </div>
  );
};

export default ComingSoon;
