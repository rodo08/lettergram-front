import { useAppDispatch } from "../../redux/hooks";
import { UserRegisterData } from "../../types/types";
import { openModalActionCreator } from "../../redux/features/uiSlice/uiSlice";

const useUser = () => {
  const url = process.env.REACT_APP_API_URL_LOCAL!;
  const dispatch = useAppDispatch();

  const registerUser = async (userData: UserRegisterData) => {
    try {
      const responseData = await fetch(`${url}/users/register`, {
        method: "POST",
        body: JSON.stringify(userData),
        headers: {
          "Content-type": "application/json; charset=UTF-8",
        },
      });
      if (responseData.status === 201) {
        dispatch(
          openModalActionCreator("Registered successfully! Please login")
        );
      }
    } catch (error: unknown) {
      throw new Error(
        `It's not possible to register: ${(error as Error).message}`
      );
    }
  };

  return { registerUser };
};

export default useUser;
