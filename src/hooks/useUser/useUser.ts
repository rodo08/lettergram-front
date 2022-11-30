import axios from "axios";
import { showModalActionCreator } from "../../redux/features/uiSlice/uiSlice";
import { useAppDispatch } from "../../redux/hooks";
import { UserRegisterData } from "../../types/types";

const useUser = () => {
  const url = process.env.REACT_APP_API_URL!;
  const dispatch = useAppDispatch();

  const registerUser = async (userData: UserRegisterData) => {
    try {
      const responseData = await axios.post(`${url}/users/signup`, userData);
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
    } catch (error: unknown) {}
  };

  return { registerUser };
};

export default useUser;
