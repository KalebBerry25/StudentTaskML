export async function requestNotificationPermission(): Promise<boolean> {
  if (!("Notification" in window)) {
    console.error("This browser does not support notifications");
    return false;
  }

  if (Notification.permission === "granted") {
    return true;
  }

  if (Notification.permission !== "denied") {
    const permission = await Notification.requestPermission();
    return permission === "granted";
  }

  return false;
}

export function showTaskReminder(
  taskTitle: string,
  options: {
    priority: "high" | "medium" | "low";
    dueDate: Date;
    reminderPrefix?: string;
    urgentIndicator?: string;
    importantIndicator?: string;
    reminderIndicator?: string;
    motivationalEnding?: string;
  }
) {
  if (Notification.permission !== "granted") {
    return;
  }

  const priorityIndicator =
    options.priority === "high"
      ? options.urgentIndicator || "URGENT:"
      : options.priority === "medium"
      ? options.importantIndicator || "Important:"
      : options.reminderIndicator || "Reminder:";

  const prefix = options.reminderPrefix || "Don't forget:";
  const ending = options.motivationalEnding || "You've got this!";

  const body = `${prefix} ${priorityIndicator} ${taskTitle}\n\nDue: ${options.dueDate.toLocaleDateString()}\n\n${ending}`;

  const priorityIcons = {
    high: "🔴",
    medium: "🟡",
    low: "🟢",
  };

  new Notification(`${priorityIcons[options.priority]} Task Reminder`, {
    body,
    icon: "/favicon.png",
    badge: "/favicon.png",
    requireInteraction: options.priority === "high",
    tag: `task-${taskTitle}`,
  });
}

export function scheduleTaskReminders(
  tasks: Array<{
    id: string;
    title: string;
    priority: "high" | "medium" | "low";
    dueDate: Date;
    reminderEnabled: boolean;
  }>,
  reminderSettings: {
    highPriorityDays: number;
    mediumPriorityDays: number;
    lowPriorityDays: number;
    quietHoursEnabled: boolean;
    quietHoursStart: string;
    quietHoursEnd: string;
    weekendModeEnabled: boolean;
    reminderPrefix: string;
    urgentIndicator: string;
    importantIndicator: string;
    reminderIndicator: string;
    motivationalEnding: string;
  }
) {
  const now = new Date();

  tasks.forEach((task) => {
    if (!task.reminderEnabled) return;

    const dueDate = new Date(task.dueDate);
    const daysUntilDue = Math.ceil(
      (dueDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)
    );

    const reminderDays =
      task.priority === "high"
        ? reminderSettings.highPriorityDays
        : task.priority === "medium"
        ? reminderSettings.mediumPriorityDays
        : reminderSettings.lowPriorityDays;

    if (daysUntilDue <= reminderDays && daysUntilDue >= 0) {
      if (reminderSettings.quietHoursEnabled) {
        const currentHour = now.getHours();
        const startHour = parseInt(reminderSettings.quietHoursStart.split(":")[0]);
        const endHour = parseInt(reminderSettings.quietHoursEnd.split(":")[0]);

        if (
          (startHour < endHour && currentHour >= startHour && currentHour < endHour) ||
          (startHour > endHour &&
            (currentHour >= startHour || currentHour < endHour))
        ) {
          return;
        }
      }

      if (reminderSettings.weekendModeEnabled) {
        const day = now.getDay();
        if (day === 0 || day === 6) {
          return;
        }
      }

      showTaskReminder(task.title, {
        priority: task.priority,
        dueDate,
        reminderPrefix: reminderSettings.reminderPrefix,
        urgentIndicator: reminderSettings.urgentIndicator,
        importantIndicator: reminderSettings.importantIndicator,
        reminderIndicator: reminderSettings.reminderIndicator,
        motivationalEnding: reminderSettings.motivationalEnding,
      });
    }
  });
}
