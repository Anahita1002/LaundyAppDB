import {User} from "../types/user.ts";
import * as userRepo from "../repositories/userRepository.ts";

export async function getAllUsers() {
    return userRepo.findAllUsers();
}

export async function getUserById(user_id: number) {
    return userRepo.findUserById(user_id);
}

export async function createUser(user_data: User) {
    return userRepo.insertUser(user_data);
}

export async function updateUser(user_id: number, user_data: Partial<User>) {
    const user = await userRepo.findUserById(user_id);
    if (!user) {
        return null;
    }
    const updatedUser = { ...user, ...user_data };
    await userRepo.updateUser(user_id, updatedUser);
    return updatedUser;
}

export async function deleteUser(user_id: number) {
    const user = await userRepo.findUserById(user_id);
    if (!user) {
        return null;
    }
    await userRepo.removeUser(user_id);
    return user;
}