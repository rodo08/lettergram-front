import axios from "axios";
import { useCallback } from "react";
import {
  deleteLettersActionCreator,
  getLetterByIdActionCreator,
  loadLettersActionCreator,
} from "../../redux/features/letterSlice/letterSlice";
import { useNavigate } from "react-router-dom";
import {
  setLoadingFalseActionCreator,
  setLoadingTrueActionCreator,
  showModalActionCreator,
} from "../../redux/features/uiSlice/uiSlice";
import { useAppDispatch } from "../../redux/hooks";
import { Letter, LetterCreate } from "../../types/letterTypes";

const useLetter = () => {
  const urlApi = process.env.REACT_APP_API_URL;
  const navigate = useNavigate();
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

  const deleteLetters = async (letterId: string) => {
    try {
      await axios.delete(`${urlApi}/letters/delete/${letterId}`, {});
      dispatch(deleteLettersActionCreator(letterId));
      dispatch(
        showModalActionCreator({
          isError: false,
          text: "your letter has been deleted",
        })
      );
    } catch (error: unknown) {
      dispatch(
        showModalActionCreator({
          isError: true,
          text: "we couldn't delete any letter",
        })
      );
    }
  };

  const createLetter = async (letterData: LetterCreate) => {
    try {
      await axios.post(`${urlApi}/letters/create`, letterData);

      dispatch(
        showModalActionCreator({
          isError: false,
          text: "New Letter created!",
        })
      );

      navigate("/home");
    } catch {
      dispatch(
        showModalActionCreator({
          isError: true,
          text: "there's something wrong with the letter",
        })
      );
    }
  };

  const getLetterById = async (id: string) => {
    try {
      const letter = await axios.get(`${urlApi}/letters/letter/${id}`);
      dispatch(getLetterByIdActionCreator(letter.data.letter));
      navigate("/detail");
    } catch {
      dispatch(
        showModalActionCreator({
          isError: true,
          text: "we couldn't access to any letter",
        })
      );
    }
  };
  return { loadLetters, deleteLetters, createLetter, getLetterById };
};

export default useLetter;
