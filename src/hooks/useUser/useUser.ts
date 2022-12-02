import axios from "axios";
import { showModalActionCreator } from "../../redux/features/uiSlice/uiSlice";
import { useAppDispatch } from "../../redux/hooks";
import { UserRegisterData } from "../../types/types";

const useUser = () => {
  const url = process.env.REACT_APP_API_URL!;
  const dispatch = useAppDispatch();

  const registerUser = async (userData: UserRegisterData) => {
    try {
      await axios.post(`${url}/users/signup`, userData);

      dispatch(
        showModalActionCreator({
          isError: false,
          text: `Register completed! welcome to lettergram!`,
        })
      );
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
