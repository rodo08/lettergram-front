import ModalStyled from "./ModalStyled";
import { ReactComponent as Icon } from "../../images/pluma-01.svg";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import { hiddenModalActionCreator } from "../../redux/features/uiSlice/uiSlice";

const Modal = (): JSX.Element => {
  const dispatch = useAppDispatch();

  const { text, isError } = useAppSelector(({ ui }) => ui.modal);

  const hideModal = () => {
    dispatch(hiddenModalActionCreator());
  };

  return (
    <>
      <ModalStyled>
        <div className={isError ? "error" : "success"}>
          <span>{text}</span>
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
