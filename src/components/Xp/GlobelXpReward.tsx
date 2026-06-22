import { clearXpReward } from "../../features/redux/user/userSlice";
import { useAppDispatch, useAppSelector } from "../../hooks/reduxHooks";
import XPRewardModal from "../Modals/XpModal";

const GlobalXPReward = () => {
  const dispatch = useAppDispatch();

  const { xpReward } = useAppSelector((state) => state.user);
  console.log(xpReward, "rewarddddd");

  if (!xpReward) return null;

  return (
    <XPRewardModal
      isOpen
      xpEarned={xpReward.earnedXp}
      totalXP={xpReward.totalXp}
      level={xpReward.level}
      levelUp={xpReward.levelUp}
      onClose={() => dispatch(clearXpReward())}
    />
  );
};
export default GlobalXPReward;
