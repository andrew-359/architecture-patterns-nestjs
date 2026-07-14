export type TError = {
  status: number;
  key: string;
};

export type TErrorsDictionary = Record<string, TError>;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type TPolicyDictionary<TUser> = Record<string, (actor: TUser, ...args: any[]) => boolean>;
