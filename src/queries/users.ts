import {
  UseCreateEnumeratorProps,
  UseGenerateUserIdProps,
} from "@/interfaces/queryprops.interface";
import { IEnumeratorAccountDTO } from "@/interfaces/requests/user.interface";
import {
  createEnumeratorAccount,
  generateUserId,
} from "@/services/national/user.service";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import toast from "react-hot-toast";

export const useGenerateUserId = ({
  isEnabled = false,
}: {
  isEnabled?: boolean;
}) => {
  const { data, isFetching, refetch, ...rest } = useQuery({
    queryKey: ["generateUserId"],
    queryFn: generateUserId,
    enabled: isEnabled,
  });
  return {
    generatingUserId: isFetching,
    regenerate: refetch,
    userId: data,
    rest,
  };
};

export const useCreateEnumerator = (props: UseCreateEnumeratorProps) => {
  const { onSuccess, onError, resetFormData } = props;
  const queryClient = useQueryClient();

  const { mutate, isPending, ...rest } = useMutation({
    mutationFn: (payload: IEnumeratorAccountDTO) =>
      createEnumeratorAccount(payload),
    onSuccess: () => {
      toast.success("Account created successfully!");
      resetFormData();
      queryClient.invalidateQueries({ queryKey: ["enumerators"] });
      onSuccess?.();
    },
    onError: (error: unknown) => {
      if (axios.isAxiosError(error)) {
        if (error.response) {
          if (error.response.status === 409) {
            toast.error(
              error.response.data?.message || "User ID or Phone already exists"
            );
          } else {
            toast.error(
              error.response.data?.message || "Failed to create account"
            );
          }
        } else {
          toast.error("Network error: Please check your connection");
        }
      } else {
        toast.error("An unexpected error occurred");
      }
      console.error("Error creating account:", error);
      onError?.(error);
    },
  });

  return {
    createEnumerator: mutate,
    creatingEnumerator: isPending,
    ...rest,
  };
};
