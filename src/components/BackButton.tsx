import { useNavigate } from "react-router-dom";

const BackButton = () => {
  const navigate = useNavigate();
  return (
    <div
      className="absolute top-5 left-3 md:left-5 w-10 md:w-14 hover:scale-110 transition-all duration-300 z-30"
      onClick={() => navigate(-1)}
    >
      <img src="/common/back.png" alt="" />
    </div>
  );
};

export default BackButton;
