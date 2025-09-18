export type Action = {type: "register", field: keyof State, value: string}
export type State = {password: string, email: string, status?: boolean}