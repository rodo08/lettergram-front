import axios from "axios";
import { useCallback } from "react";
import { loadLettersActionCreator } from "../../redux/features/letterSlice/letterSlice";
import {
  setLoadingFalseActionCreator,
  setLoadingTrueActionCreator,
  showModalActionCreator,
} from "../../redux/features/uiSlice/uiSlice";
import { useAppDispatch } from "../../redux/hooks";

const useLetter = () => {
  const urlApi = process.env.REACT_APP_API_URL;
  const dispatch = useAppDispatch();
  const token = localStorage.getItem("token");

  const loadLetters = useCallback(async () => {
    try {
      dispatch(setLoadingTrueActionCreator());
      const response = await axios.get(`${urlApi}/letters`, {
        headers: {
          Authorization: "Bearer " + token,
        },
      });

      const apiResponse = response.data;

      dispatch(loadLettersActionCreator(apiResponse));
    } catch (error: unknown) {
      dispatch(
        showModalActionCreator({
          isError: true,
          text: "No hay ningun post disponible",
        })
      );
    } finally {
      dispatch(setLoadingFalseActionCreator());
    }
  }, [dispatch, token, urlApi]);

  return { loadLetters };
};

export default useLetter;
