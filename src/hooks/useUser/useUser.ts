import { showModalActionCreator } from "../../redux/features/uiSlice/uiSlice";
import { useAppDispatch } from "../../redux/hooks";
import { UserRegisterData } from "../../types/types";

const useUser = () => {
  const url = process.env.REACT_APP_API_URL!;
  const dispatch = useAppDispatch();

  const registerUser = async (userData: UserRegisterData) => {
    try {
      const responseData = await fetch(`${url}/users/signup`, {
        method: "POST",
        body: JSON.stringify(userData),
        headers: {
          "Content-type": "application/json; charset=UTF-8",
        },
      });
      if (responseData.status === 201) {
        dispatch(
          showModalActionCreator({
            isError: false,
            text: `Register completed! welcome to lettergram!`,
          })
        );
      } else {
        dispatch(
          showModalActionCreator({
            isError: true,
            text: "It's not possible to register",
          })
        );
      }
    } catch (error: unknown) {
      dispatch(
        showModalActionCreator({
          isError: true,
          text: "It's not possible to register",
        })
      );
    }
  };

  return { registerUser };
};

export default useUser;
