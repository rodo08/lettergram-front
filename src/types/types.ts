export interface User {
  id: string;
  username: string;
  token: string;
}

export interface UserState extends User {
  isLogged: boolean;
}

export interface UiState {
  modal: {
    text: string;
    showModal: boolean;
    isError: boolean;
  };
  isLoading: boolean;
}

export interface ShowModalActionPayload {
  isError: boolean;
  text: string;
}

export interface UserCredentials {
  username: string;
  password: string;
}

export interface UserRegisterData extends UserCredentials {
  email: string;
}

export interface JwtCustomPayload {
  id: string;
  username: string;
}
