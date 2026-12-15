import { Router, type Request, type Response } from "express";

const router = Router();

router.get("/profile", (req: Request, res: Response) => {
  res.status(200).json({ message: "user profile route working perfectly" });
});

router.get("/:id", (req: Request, res: Response) => {
  const { id } = req.params;
  res.status(200).json({ id });
});

router.post("/registration", (req: Request, res: Response) => {
  res.status(201).json({ created: req.body });
});


export default router;