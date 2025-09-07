 import { Request, Response } from 'express';
import { IAuthService } from '../../Domain/services/auth/IAuthService';
import jwt from 'jsonwebtoken';

export class AuthController {
  constructor(private authService: IAuthService) {}

  public async prijava(req: Request, res: Response): Promise<void> {
    try {
      const { korisnickoIme, lozinka } = req.body;
      const result = await this.authService.prijava(korisnickoIme, lozinka);
      if (result.id && result.id !== 0) {
        const token = jwt.sign(
          { id: result.id, korisnickoIme: result.korisnickoIme, uloga: result.uloga },
          process.env.JWT_SECRET ?? 'secret',
          { expiresIn: '6h' }
        );
        res.status(200).json({ success: true, message: 'Uspešna prijava', data: { ...result, token } });
      } else {
        res.status(401).json({ success: false, message: 'Неисправно корисничко име или лозинка' });
      }
    } catch (err) {
      res.status(500).json({ success: false, message: err });
    }
  }

  public async registracija(req: Request, res: Response): Promise<void> {
    try {
      const { korisnickoIme, lozinka, uloga } = req.body;
      const result = await this.authService.registracija(korisnickoIme, uloga, lozinka);
      if (result.id && result.id !== 0) {
        const token = jwt.sign(
          { id: result.id, korisnickoIme: result.korisnickoIme, uloga: result.uloga },
          process.env.JWT_SECRET ?? 'secret',
          { expiresIn: '6h' }
        );
        res.status(201).json({ success: true, message: 'Uspešna registracija', data: { ...result, token } });
      } else {
        res.status(400).json({ success: false, message: 'Регистрација није успела. Корисничко име већ постоји.' });
      }
    } catch (err) {
      res.status(500).json({ success: false, message: err });
    }
  }
}