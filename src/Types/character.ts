export type Character = {
  id: string;
  name: string;
  animal: string;
  image: string;
  sadImage: string;
  intelligence: string;
  cardImage?: string;
};

export type Avatar = {
  id?: string;
  name: string;
  animal: string;
  image: string;
  url: string;
};
