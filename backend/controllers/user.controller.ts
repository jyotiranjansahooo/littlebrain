import express, { Request, Response, Router, NextFunction } from "express";
import { registerUser } from "../services/auth.service";
export const register = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const user = await registerUser(req.body);

    res.status(201).json({
      success: true,
      message: "Registration successful",
      data: user
    });

  } catch (error) {
    next(error);
  }
};