import { prisma } from '../prisma';
import { NotificationChannel, NotificationLogEntry } from '@urimai-kaavalan/types';

export interface SendMultiChannelNotificationInput {
  userId: string;
  channels: NotificationChannel[];
  recipientPhone: string;
  title: string;
  message: string;
}

export class MultiChannelNotificationService {
  public static async sendNotification(input: SendMultiChannelNotificationInput): Promise<NotificationLogEntry[]> {
    let { userId } = input;
    const { channels, recipientPhone, title, message } = input;
    const logs: NotificationLogEntry[] = [];

    // Verify user exists in User table
    const existingUser = await prisma.user.findUnique({ where: { id: userId } });
    if (!existingUser) {
      const fallbackUser = await prisma.user.findFirst();
      if (fallbackUser) {
        userId = fallbackUser.id;
      }
    }

    if (userId) {
      // Create primary in-app notification in DB
      await prisma.notification.create({
        data: {
          userId,
          title,
          message,
          isRead: false,
        },
      });
    }

    for (const channel of channels) {
      const providerName = channel === 'PUSH' ? 'WEB_PUSH_GATEWAY' : `MOCK_${channel}_GATEWAY`;
      
      const dbLog = await prisma.notificationLog.create({
        data: {
          userId,
          channel,
          recipient: recipientPhone,
          message,
          status: 'DELIVERED',
          providerName,
        },
      });

      logs.push({
        id: dbLog.id,
        userId: dbLog.userId,
        channel: dbLog.channel as NotificationChannel,
        recipient: dbLog.recipient,
        message: dbLog.message,
        status: dbLog.status as any,
        providerName: dbLog.providerName,
        sentAt: dbLog.sentAt.toISOString(),
      });
    }

    return logs;
  }

  public static async getUserNotificationLogs(userId: string): Promise<NotificationLogEntry[]> {
    const logs = await prisma.notificationLog.findMany({
      where: { userId },
      orderBy: { sentAt: 'desc' },
      take: 20,
    });

    return logs.map((l) => ({
      id: l.id,
      userId: l.userId,
      channel: l.channel as NotificationChannel,
      recipient: l.recipient,
      message: l.message,
      status: l.status as any,
      providerName: l.providerName,
      sentAt: l.sentAt.toISOString(),
    }));
  }
}
