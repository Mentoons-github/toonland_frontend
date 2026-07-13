import { toast } from "sonner";
import ToonToast from "../components/ToonToast.tsx";

export const showSuccessToast = (
  title: string,
  message: string,
  image?: string,
) => {
  toast.custom(() => (
    <ToonToast title={title} message={message} image={image} type="success" />
  ));
};

export const showErrorToast = (
  title: string,
  message: string,
  image?: string,
) => {
  toast.custom(() => (
    <ToonToast title={title} message={message} image={image} type="error" />
  ));
};
