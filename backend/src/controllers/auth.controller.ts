import { Request, Response } from "express";
import { AuthService } from "../services/auth.service";

export class AuthController {
  static async sendOtp(req: Request, res: Response) {
    const { email } = req.body;
    if (!email) return res.status(400).json({ message: "Email required" });
    await AuthService.sendOtp(email);
    return res.json({ ok: true, message: "OTP sent (check logs or email)" });
  }

  static async verifyOtp(req: Request, res: Response) {
    const { email, otp } = req.body;
    if (!email || !otp) return res.status(400).json({ message: "email + otp required" });
    try {
      const result = await AuthService.verifyOtp(email, otp);
      return res.json(result);
    } catch (err: any) {
      return res.status(400).json({ message: err.message });
    }
  }
}
