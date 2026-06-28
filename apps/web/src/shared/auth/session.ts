export type SessionUser = {
  id: string;
  name: string;
  email: string;
};

export type Session = {
  user: SessionUser | null;
};

export const emptySession: Session = {
  user: null,
};
