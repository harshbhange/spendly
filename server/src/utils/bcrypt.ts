import bcrypt from "bcryptjs";

const SALT_ROUNDS = 12;

export const hashPassword = async (password: string): Promise<string> => {
    const hash = await bcrypt.hash(password, SALT_ROUNDS);
    if (!hash) {
        throw new Error("unable to hash password");
    }
    return hash;
};

export const comparePassword = async (password: string, hash: string): Promise<boolean> => {
    return await bcrypt.compare(password, hash);
};
