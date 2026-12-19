import { NextFunction, Request, Response } from "express";

import { BanActionEnum } from "../enums/ban-action.enum";
import { StatusCodesEnum } from "../enums/status-codes.enum";
import { ITokenPayload } from "../interfaces/token.interface";
import { IUserDTO, IUserQuery } from "../interfaces/user.interface";
import { userService } from "../services/user.service";

class UserController {
  public async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const { userId } = res.locals.tokenPayload as ITokenPayload;
      const query = req.query as any as IUserQuery;
      const data = await userService.getAll(query, userId);
      res.status(StatusCodesEnum.OK).json(data);
    } catch (e) {
      next(e);
    }
  }

  public async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const data = await userService.getById(id);
      res.status(StatusCodesEnum.OK).json(data);
    } catch (e) {
      next(e);
    }
  }

  public async create(req: Request, res: Response, next: NextFunction) {
    try {
      const user = req.body as IUserDTO;
      const data = await userService.create(user);
      res.status(StatusCodesEnum.CREATED).json(data);
    } catch (e) {
      next(e);
    }
  }

  public async updateById(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const user = req.body as Partial<IUserDTO>;
      const data = await userService.updateById(id, user);
      res.status(StatusCodesEnum.OK).json(data);
    } catch (e) {
      next(e);
    }
  }

  public async roleUpdate(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const { userId } = res.locals.tokenPayload as ITokenPayload;
      const data = await userService.roleUpdate(id, userId);
      res.status(StatusCodesEnum.OK).json(data);
    } catch (e) {
      next(e);
    }
  }

  public async blockUnblockUser(
    req: Request,
    res: Response,
    next: NextFunction,
  ) {
    try {
      const { id, action } = req.params;
      const { userId } = res.locals.tokenPayload as ITokenPayload;
      const data = await userService.blockUnblockUser(
        id,
        userId,
        action as BanActionEnum,
      );
      res.status(StatusCodesEnum.OK).json(data);
    } catch (e) {
      next(e);
    }
  }
}

export const userController = new UserController();
