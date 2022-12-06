import { Link } from "react-router-dom";
import Button from "../Button/Button";
import CreateFormStyled from "./CreateFormStyled";

const CreateForm = (): JSX.Element => {
  return (
    <div className="wrapper">
      <CreateFormStyled>
        <div className="wrapper__title">
          <h2>
            let's make a <span>letter</span>
          </h2>
        </div>
        <div className="create-form__form-stroke">
          <label htmlFor="image">add image's url</label>
          <input
            type="text"
            autoComplete="off"
            id="image"
            placeholder="insert image's url"
          />
          <label htmlFor="title">let's write a title</label>
          <input
            type="text"
            autoComplete="off"
            id="title"
            placeholder="write a title here"
          />
          <label htmlFor="description">add a description</label>
          <input
            type="text"
            autoComplete="off"
            id="description"
            placeholder="write a description here"
          />
          <label htmlFor="location">where's this coming from</label>
          <input
            type="text"
            autoComplete="off"
            id="location"
            placeholder="write a location here"
          />
        </div>

        <Button text="create letter" action={() => {}} ariaLabel={"create"} />
        <div className="home-link">
          <span>what next?</span> <Link to={"/register"}>go to main page.</Link>
        </div>
      </CreateFormStyled>
    </div>
  );
};

export default CreateForm;
