import { IEnumeratorAccountDTO } from "@/interfaces/requests/user.interface";
import { ApiResponse } from "@/interfaces/responses/api.interface";
import { IGenerateUserIdResponse } from "@/interfaces/responses/user.interface";
import { getRequest, postRequest } from "@/utils/ApiCaller";
import toast from "react-hot-toast";

export const generateUserId = async () => {
  try {
    const response = await getRequest<string>({
      url: "/api/Enumerator/generate/userid",
    });
    toast.success("UserId Generated");
    return response;
  } catch (error) {
    throw error;
  }
};

export const createEnumeratorAccount = async (
  payload: IEnumeratorAccountDTO
) => {
  const response = await postRequest<IEnumeratorAccountDTO, ApiResponse<any>>({
    url: "/api/Enumerator/create",
    payload,
  });
  return response;
};
