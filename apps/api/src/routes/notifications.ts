import { Router, Response } from 'express';
import { authenticateToken, AuthenticatedRequest } from '../middleware/auth';
import { NotificationService } from '../services/notificationService';

export const notificationsRouter = Router();

notificationsRouter.get('/', authenticateToken, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const notifications = await NotificationService.getUserNotifications(req.user!.userId);
    return res.status(200).json({ success: true, data: notifications });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : 'Unknown error';
    return res.status(500).json({ success: false, error: { code: 'SERVER_ERROR', message: errorMsg } });
  }
});

notificationsRouter.patch('/:id/read', authenticateToken, async (req: AuthenticatedRequest, res: Response) => {
  try {
    await NotificationService.markAsRead(req.params.id, req.user!.userId);
    return res.status(200).json({ success: true, data: { message: 'Notification marked as read.' } });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : 'Unknown error';
    return res.status(500).json({ success: false, error: { code: 'SERVER_ERROR', message: errorMsg } });
  }
});

notificationsRouter.post('/multi-channel', authenticateToken, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { channels, recipientPhone, title, message } = req.body;
    const { MultiChannelNotificationService } = await import('../services/multiChannelNotificationService');

    const logs = await MultiChannelNotificationService.sendNotification({
      userId: req.user!.userId,
      channels: channels || ['PUSH', 'SMS'],
      recipientPhone: recipientPhone || '+91 98765 43210',
      title,
      message,
    });

    return res.status(200).json({ success: true, data: logs });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : 'Unknown error';
    return res.status(500).json({ success: false, error: { code: 'SERVER_ERROR', message: errorMsg } });
  }
});

notificationsRouter.get('/logs', authenticateToken, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { MultiChannelNotificationService } = await import('../services/multiChannelNotificationService');
    const logs = await MultiChannelNotificationService.getUserNotificationLogs(req.user!.userId);
    return res.status(200).json({ success: true, data: logs });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : 'Unknown error';
    return res.status(500).json({ success: false, error: { code: 'SERVER_ERROR', message: errorMsg } });
  }
});

