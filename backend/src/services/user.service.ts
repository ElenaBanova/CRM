import { BanActionEnum } from "../enums/ban-action.enum";
import { RoleEnum } from "../enums/role.enum";
import { StatusCodesEnum } from "../enums/status-codes.enum";
import { ApiError } from "../errors/api.errors";
import { IPaginatedUsersResponse } from "../interfaces/paginated-response.interface";
import {
  IUser,
  IUserDTO,
  IUserQuery,
  IUsersWithIndexAndLastLogin,
} from "../interfaces/user.interface";
import { tokenRepository } from "../repositories/token.repository";
import { userRepository } from "../repositories/user.repository";

class UserService {
  public async getAll(
    query: IUserQuery,
    currentUserId: string,
  ): Promise<IPaginatedUsersResponse<IUsersWithIndexAndLastLogin>> {
    const { users, totalItems, totalStatistic } = await userRepository.getAll(
      query,
      currentUserId,
    );

    const totalPages = Math.ceil(totalItems / query.pageSize);

    return {
      totalItems,
      totalPages,
      prevPage: !!(query.page - 1),
      nextPage: query.page + 1 <= totalPages,
      data: users,
      totalStatistic,
    };
  }

  public async create(user: IUserDTO): Promise<IUser> {
    await this.isEmailUnique(user.email);
    return await userRepository.create(user);
  }

  public async getById(id: string): Promise<IUser> {
    const user = await userRepository.getById(id);

    if (!user) {
      throw new ApiError("User not found", StatusCodesEnum.NOT_FOUND);
    }

    return user;
  }

  public async updateById(id: string, user: Partial<IUser>): Promise<IUser> {
    const userInDb = await userRepository.getById(id);

    if (!userInDb) {
      throw new ApiError("User not found", StatusCodesEnum.NOT_FOUND);
    }

    if (user.email && user.email !== userInDb.email) {
      await this.isEmailUnique(user.email, id);
    }

    return await userRepository.updateById(id, user);
  }

  public async isEmailUnique(email: string, exceptId?: string): Promise<void> {
    const user = await userRepository.getByEmail(email);

    if (user && String(user._id) !== String(exceptId)) {
      throw new ApiError(
        "A user with this email already exists",
        StatusCodesEnum.BAD_REQUEST,
      );
    }
  }

  public async roleUpdate(id: string, adminId: string): Promise<IUser> {
    if (id === adminId) {
      throw new ApiError(
        "You cannot change your own role",
        StatusCodesEnum.FORBIDDEN,
      );
    }

    const user = await userRepository.getById(id);
    if (!user) {
      throw new ApiError("User not found", StatusCodesEnum.BAD_REQUEST);
    }

    const newRole =
      user.role === RoleEnum.ADMIN ? RoleEnum.MANAGER : RoleEnum.ADMIN;

    const updated = await userRepository.updateById(id, { role: newRole });

    await tokenRepository.revokeAllByUserId(id);

    return updated;
  }

  public async blockUnblockUser(
    id: string,
    userId: string,
    action: BanActionEnum,
  ): Promise<IUser> {
    const user = await userRepository.getById(id);

    if (!user) {
      throw new ApiError("User not found", StatusCodesEnum.BAD_REQUEST);
    }

    if (id === userId) {
      throw new ApiError("No permitted", StatusCodesEnum.FORBIDDEN);
    }

    if (action === BanActionEnum.BAN) {
      return await userService.updateById(id, {
        blockUser: true,
      });
    }

    return await userService.updateById(id, {
      blockUser: false,
    });
  }
}

export const userService = new UserService();
