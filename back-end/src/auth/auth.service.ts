import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UserService } from '../user/user.service';
import { SignupDto } from './dto/signup.dto';
import { MailService } from '../mail/mail.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  private refreshTokens: Map<number, string> = new Map();
  
  constructor(
    private readonly jwtService: JwtService,
    private readonly userService: UserService,
    private readonly mailService: MailService,
  ) {}

  async login(body: { email: string; password: string }): Promise<any> {
    if (!body.email || !body.password) {
      throw new UnauthorizedException('Email and password are required');
    }

    // Récupérer l'utilisateur depuis la base de données
    const user = await this.userService.findByEmail(body.email);

    if (!user) {
      throw new UnauthorizedException('Invalid email or password');
    }

    // Vérifier le mot de passe haché
    const isPasswordValid = await bcrypt.compare(body.password, user.password);
    
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid email or password');
    }

    // Créer les tokens
    const payload = { userId: user.id, email: user.email, role: user.role };
    
    // Access token (15 minutes)
    const access_token = this.jwtService.sign(payload, {
      secret: process.env.JWT_SECRET || 'secret_key',
      expiresIn: '15m',
    });

    // Refresh token (7 jours)
    const refresh_token = this.jwtService.sign(payload, {
      secret: process.env.JWT_REFRESH_SECRET || 'votre-refresh-secret-key',
      expiresIn: '7d',
    });

    // Sauvegarder le refresh token
    this.refreshTokens.set(user.id, refresh_token);

    return {
      message: 'Login successful',
      access_token,
      refresh_token,
      user: {
        id: user.id,
        email: user.email,
        role: user.role,
      },
    };
  }

  refreshToken(oldRefreshToken: string): any {
    try {
      // Vérifier le refresh token
      const payload = this.jwtService.verify(oldRefreshToken, {
        secret: process.env.JWT_REFRESH_SECRET || 'votre-refresh-secret-key',
      });

      // Vérifier qu'il est dans notre liste
      const storedToken = this.refreshTokens.get(payload.userId);
      if (storedToken !== oldRefreshToken) {
        throw new UnauthorizedException('Invalid refresh token');
      }

      // Créer un nouveau access token
      const newPayload = { 
        userId: payload.userId, 
        email: payload.email, 
        role: payload.role 
      };
      
      const access_token = this.jwtService.sign(newPayload, {
        secret: process.env.JWT_SECRET || 'secret_key',
        expiresIn: '15m',
      });

      return {
        message: 'Token refreshed',
        access_token,
        refresh_token: oldRefreshToken,
      };
    } catch (error) {
      throw new UnauthorizedException('Invalid or expired refresh token');
    }
  }

  getAuthInfo(): string {
    return 'This is some authentication info';
  }

  async register(body: SignupDto) {
    const { email, password, role } = body;
    
    // Vérifier si l'utilisateur existe déjà
    const existingUser = await this.userService.findByEmail(email);
    if (existingUser) {
      throw new ConflictException('User with this email already exists');
    }
    
    // Créer l'utilisateur (le mot de passe sera automatiquement haché par le hook @BeforeInsert)
    await this.userService.create({ email, password, role });
    
    return {
      message: 'User registered successfully',
    };
  }

  // Méthode pour se déconnecter (supprimer le refresh token)
  logout(userId: number): { message: string } {
    this.refreshTokens.delete(userId);
    return { message: 'Logged out successfully' };
  }

  // Méthodes pour la réinitialisation de mot de passe
   async forgotPassword(email: string): Promise<{ message: string }> {
    try {
      const resetToken = await this.userService.createPasswordResetToken(email);
      
      // URL du frontend (change selon ton setup)
      const resetUrl = `exp://192.168.11.106:8081/--/reset-password?token=${resetToken}`;
      // Envoyer l'email
      await this.mailService.sendPasswordResetEmail(email, resetUrl);
      
      return { message: 'If the email exists, a reset link has been sent' };
    } catch (error) {
      console.error('Error in forgotPassword:', error);
      return { message: 'If the email exists, a reset link has been sent' };
    }
  }

  async resetPassword(token: string, newPassword: string): Promise<{ message: string }> {
    try {
      const user = await this.userService.findByResetToken(token);
      
      if (!user) {
        throw new UnauthorizedException('Invalid or expired token');
      }

      await this.userService.resetPassword(token, newPassword);
      
      // Envoyer email de confirmation
      await this.mailService.sendPasswordChangedEmail(user.email);
      
      return { message: 'Password reset successfully' };
    } catch (error) {
      throw new UnauthorizedException('Invalid or expired token');
    }
  }
}