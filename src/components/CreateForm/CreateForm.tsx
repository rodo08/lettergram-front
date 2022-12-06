import React, { useState } from "react";
import { Link } from "react-router-dom";
import useLetter from "../../hooks/useLetter/useLetter";
import { LetterCreate } from "../../types/letterTypes";
import Button from "../Button/Button";
import CreateFormStyled from "./CreateFormStyled";

const initialCreateLetter = {
  title: "",
  description: "",
  image: "",
  location: "",
};

const CreateForm = (): JSX.Element => {
  const { createLetter } = useLetter();
  const [formLetter, seetFormLetter] = useState(initialCreateLetter);

  const handleInputChange = (
    event:
      | React.ChangeEvent<HTMLInputElement>
      | React.ChangeEvent<HTMLTextAreaElement>
  ) => {
    seetFormLetter({
      ...formLetter,
      [event.target.id]: event.target.value,
    });
  };

  const handleSubmit = (event: React.SyntheticEvent) => {
    event.preventDefault();

    const formLetterToSubmit: LetterCreate = {
      image: formLetter.image,
      title: formLetter.title,
      description: formLetter.description,
      location: formLetter.location,
    };

    createLetter(formLetterToSubmit);
  };

  return (
    <div className="wrapper">
      <CreateFormStyled onSubmit={handleSubmit}>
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
            onChange={handleInputChange}
          />
          <label htmlFor="title">let's write a title</label>
          <input
            type="text"
            autoComplete="off"
            id="title"
            placeholder="write a title here"
            onChange={handleInputChange}
          />
          <label htmlFor="description">add a description</label>
          <input
            type="text"
            autoComplete="off"
            id="description"
            placeholder="write a description here"
            onChange={handleInputChange}
          />
          <label htmlFor="location">where's this coming from</label>
          <input
            type="text"
            autoComplete="off"
            id="location"
            placeholder="write a location here"
            onChange={handleInputChange}
          />
        </div>

        <Button
          text="create letter"
          action={() => handleSubmit}
          ariaLabel={"create"}
        />
        <div className="home-link">
          <span>what next?</span> <Link to={"/register"}>go to main page.</Link>
        </div>
      </CreateFormStyled>
    </div>
  );
};

export default CreateForm;
