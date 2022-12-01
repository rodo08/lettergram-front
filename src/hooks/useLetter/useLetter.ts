import axios from "axios";
import { useCallback } from "react";
import { loadLettersActionCreator } from "../../redux/features/letterSlice/letterSlice";
import {
  setLoadingFalseActionCreator,
  setLoadingTrueActionCreator,
  showModalActionCreator,
} from "../../redux/features/uiSlice/uiSlice";
import { useAppDispatch } from "../../redux/hooks";
import { Letter } from "../../types/letterTypes";

const useLetter = () => {
  const urlApi = process.env.REACT_APP_API_URL;
  const dispatch = useAppDispatch();
  const token = localStorage.getItem("token");

  const loadLetters = useCallback(async () => {
    try {
      dispatch(setLoadingTrueActionCreator());
      const response = await axios.get<{ letters: Letter[] }>(
        `${urlApi}/letters/list`,
        {
          headers: {
            Authorization: "Bearer " + token,
          },
        }
      );

      const apiResponse = response.data;

      dispatch(loadLettersActionCreator(apiResponse.letters));
    } catch (error: unknown) {
      dispatch(
        showModalActionCreator({
          isError: true,
          text: "There's no letters available",
        })
      );
    } finally {
      dispatch(setLoadingFalseActionCreator());
    }
  }, [dispatch, token, urlApi]);

  return { loadLetters };
};

export default useLetter;
