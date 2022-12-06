export interface Letter {
  id: string;
  title: string;
  description: string;
  image: string;
  location: string;
}

export interface LettersState {
  letters: Letter[];
}

export interface LetterCreate {
  title: string;
  description: string;
  image: string;
  location: string;
}
