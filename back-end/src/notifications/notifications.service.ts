import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Expo, ExpoPushMessage, ExpoPushTicket } from 'expo-server-sdk';
import { NotificationToken } from './entities/notification-token.entity';

@Injectable()
export class NotificationsService {
  private expo: Expo;
  private readonly logger = new Logger(NotificationsService.name);

  constructor(
    @InjectRepository(NotificationToken)
    private readonly tokenRepository: Repository<NotificationToken>,
  ) {
    this.expo = new Expo();
  }

  async registerToken(userId: number, expoPushToken: string): Promise<NotificationToken> {
    if (!Expo.isExpoPushToken(expoPushToken)) {
      throw new Error(`Token invalide: ${expoPushToken}`);
    }

    const existing = await this.tokenRepository.findOne({
      where: { token: expoPushToken }
    });

    if (existing) {
      return existing;
    }

    const newToken = this.tokenRepository.create({
      token: expoPushToken,
      user: { id: userId },
    });

    return this.tokenRepository.save(newToken);
  }

  async unregisterToken(expoPushToken: string): Promise<void> {
    await this.tokenRepository.delete({ token: expoPushToken });
  }

  async sendToUser(expoPushToken: string, title: string, body: string, data?: any) {
    if (!Expo.isExpoPushToken(expoPushToken)) {
      this.logger.warn(`Token invalide: ${expoPushToken}`);
      return;
    }

    const messages: ExpoPushMessage[] = [{
      to: expoPushToken,
      sound: 'default',
      title,
      body,
      data,
      priority: 'high',
      channelId: 'default',
    }];

    try {
      const tickets = await this.expo.sendPushNotificationsAsync(messages);
      this.logger.debug(`Notification envoyée:`, tickets);

      // Vérifier les erreurs dans les tickets
      tickets.forEach((ticket: ExpoPushTicket) => {
        if (ticket.status === 'error') {
          this.logger.error(`Erreur ticket:`, {
            message: ticket.message,
            details: ticket.details,
          });
        }
      });

      return tickets;
    } catch (error) {
      this.logger.error(`Erreur lors de l'envoi: ${error}`);
      throw error;
    }
  }

 
  async sendProximityNotification(
    userId: number,
    magasinNom: string,
    promoTitre: string,
    tauxReduction: number,
    magasinId: number,
    promoId: number,
  ): Promise<void> {
    try {
      // 1. Récupérer le token de l'utilisateur
      const tokenEntity = await this.tokenRepository.findOne({
        where: { user: { id: userId } },
      });

      if (!tokenEntity) {
        this.logger.warn(`Aucun token pour user ${userId}`);
        return;
      }

      // 2. Créer le message
      const title = ` Promo à proximité !`;
      const body = `${magasinNom} : ${promoTitre} - ${tauxReduction}% de réduction !`;
      const data = {
        type: 'proximity',
        magasinId: magasinId,
        promoId: promoId,
        magasinNom: magasinNom,
        promoTitre: promoTitre,
        tauxReduction: tauxReduction,
      };

      // 3. Envoyer la notification
      this.logger.log(`Envoi notification proximité à user ${userId}: ${magasinNom}`);
      await this.sendToUser(tokenEntity.token, title, body, data);

    } catch (error) {
      this.logger.error(`Erreur sendProximityNotification:`, error);
    }
  }

 
  async sendToMultipleUsers(
    userIds: number[],
    title: string,
    body: string,
    data?: any,
  ): Promise<void> {
    const tokens = await this.tokenRepository.find({
      where: userIds.map(id => ({ user: { id } })),
    });

    const messages: ExpoPushMessage[] = tokens.map(tokenEntity => ({
      to: tokenEntity.token,
      sound: 'default',
      title,
      body,
      data,
      priority: 'high',
      channelId: 'default',
    }));

    if (messages.length === 0) {
      this.logger.warn('Aucun token trouvé pour les utilisateurs');
      return;
    }

    try {
      const chunks = this.expo.chunkPushNotifications(messages);
      const allTickets: ExpoPushTicket[] = [];

      for (const chunk of chunks) {
        const ticketChunk = await this.expo.sendPushNotificationsAsync(chunk);
        allTickets.push(...ticketChunk);
      }

      this.logger.log(`${allTickets.length} notifications envoyées`);

      // Vérifier les erreurs
      allTickets.forEach((ticket: ExpoPushTicket) => {
        if (ticket.status === 'error') {
          this.logger.error(`Erreur ticket:`, {
            message: ticket.message,
            details: ticket.details,
          });
        }
      });
    } catch (error) {
      this.logger.error(`Erreur sendToMultipleUsers:`, error);
      throw error;
    }
  }
}