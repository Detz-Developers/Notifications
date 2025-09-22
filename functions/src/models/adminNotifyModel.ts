export interface AdminNotification {
  id?: string;
  type: 'service-due' | 'battery-return' | 'task-reminder' | 'repair-completed' | 'service-overdue' | 'new-task';
  title: string;
  message: string;
  priority: 'high' | 'medium' | 'low';
  timestamp: number;
  isRead: boolean;
  hasIndicator?: boolean;
}
