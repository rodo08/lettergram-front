import ModalStyled from "./ModalStyled";
import { ReactComponent as Icon } from "../../images/pluma-01.svg";
import { useAppDispatch } from "../../redux/hooks";
import { hiddenModalActionCreator } from "../../redux/features/uiSlice/uiSlice";

interface ModalProps {
  text: string;
  isError: boolean;
}

const Modal = ({ text, isError }: ModalProps): JSX.Element => {
  const dispatch = useAppDispatch();

  const hideModal = () => {
    dispatch(hiddenModalActionCreator());
  };

  return (
    <>
      <ModalStyled>
        <div>
          <span>
            {isError
              ? "Oops, something weird happened, please try again later"
              : "Register completed! Welcome to Lettergram!"}
          </span>
          <Icon
            className="modal__close"
            onClick={hideModal}
            aria-label="Close modal info"
          />
        </div>
      </ModalStyled>
    </>
  );
};

export default Modal;
