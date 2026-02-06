import axios, { AxiosError } from "axios";
import { toast } from "react-hot-toast";

type DynamicObject = {
  [key: string]: string;
};

export function handleMutationError(error: Error | AxiosError) {
  try {
    toast.dismiss();
    if (axios.isAxiosError(error)) {
      // ---------------------------------------------------------------
      if (error.code === "ERR_CANCELED") {
        toast.error("Upload cancelled. You can try again anytime.");
        return;
      }
      if (
        error?.response?.data?.message &&
        typeof error?.response?.data?.message === "string"
      ) {
        toast.error(error?.response?.data?.message);
        return;
      }

      // ---------------------------------------------------------------

      if (
        error?.response?.data?.message &&
        Array.isArray(error.response.data.message)
      ) {
        const messages = error.response.data.message.flatMap(
          (each: { constraints: DynamicObject }) => {
            if (each?.constraints) {
              return Object.values(each.constraints);
            }
            return [];
          },
        );

        messages.forEach((msg: string) => toast.error(msg));
        return;
      }

      // ---------------------------------------------------------------

      if (error?.message && typeof error?.message === "string") {
        toast.error(error?.message);
        return;
      }

      // ---------------------------------------------------------------

      toast.error("An unexpected error occurred");
      return;
    } else {
      toast.error("An unexpected error occurred");
    }
  } catch {
    toast.error("An unexpected error occurred");
  }
}
