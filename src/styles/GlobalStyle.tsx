import { createGlobalStyle } from "styled-components";
import "@fontsource/roboto";
import "@fontsource/poppins";
import mainStyleColors from "./Theme";
const GlobalStyle = createGlobalStyle`


* {
  box-sizing: border-box;
}

body,
html {
  margin: 0;
  font-family: "", sans-serif;
    background-color: ${mainStyleColors.backgroundColor}

}

button,
textarea,
select {
  font: inherit;
}

input {
  font-family: "Roboto";
}

button,
a {
  cursor: pointer;
}

ul {
  list-style: none;
  list-style-position: outside;
  margin-block-start: 0;
  margin-block-end: 0;
  padding-inline-start: 0;
}

p,
h1,
h2,
h3,
h4,
h5,
h6 {
  margin: 0;
}`;

export default GlobalStyle;
