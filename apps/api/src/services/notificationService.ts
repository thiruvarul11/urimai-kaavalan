import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export interface CreateNotificationParams {
  userId: string;
  title: string;
  message: string;
}

export class NotificationService {
  static async send(params: CreateNotificationParams) {
    // 1. Create in-app notification record
    const notification = await prisma.notification.create({
      data: {
        userId: params.userId,
        title: params.title,
        message: params.message,
      },
    });

    // 2. Dispatch mock external channels (SMS / WhatsApp / Email)
    console.log(`[NOTIFICATION DISPATCH STUB] User: ${params.userId} | ${params.title}: ${params.message}`);

    return notification;
  }

  static async getUserNotifications(userId: string) {
    return prisma.notification.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      take: 50,
    });
  }

  static async markAsRead(id: string, userId: string) {
    return prisma.notification.updateMany({
      where: { id, userId },
      data: { isRead: true },
    });
  }
}
