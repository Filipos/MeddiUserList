export interface Avatar {
  title: string;
  description: string;
  url: string;
}

export interface User {
  uuid: string;
  first_name: string;
  last_name: string;
  email: string;
  avatar: Avatar;
}