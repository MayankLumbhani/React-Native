import { removeToken } from "./token.js";

export const logout =  async () => {
    await removeToken();
}
