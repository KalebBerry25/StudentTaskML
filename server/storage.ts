import {
  type User,
  type InsertUser,
  type Task,
  type InsertTask,
  type ReminderSettings,
  type InsertReminderSettings,
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getTasks(userId: string): Promise<Task[]>;
  getTask(id: string): Promise<Task | undefined>;
  createTask(task: InsertTask & { userId: string }): Promise<Task>;
  updateTask(id: string, task: Partial<InsertTask>): Promise<Task>;
  deleteTask(id: string): Promise<void>;
  
  getReminderSettings(userId: string): Promise<ReminderSettings | undefined>;
  upsertReminderSettings(settings: Omit<InsertReminderSettings, "userId"> & { userId: string }): Promise<ReminderSettings>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private tasks: Map<string, Task>;
  private reminderSettings: Map<string, ReminderSettings>;

  constructor() {
    this.users = new Map();
    this.tasks = new Map();
    this.reminderSettings = new Map();
    
    const defaultUserId = "user-1";
    const defaultUser: User = {
      id: defaultUserId,
      username: "sarah.wilson",
      password: "password123",
      name: "Sarah Wilson",
      role: "Student",
    };
    this.users.set(defaultUserId, defaultUser);
    
    const defaultSettings: ReminderSettings = {
      id: randomUUID(),
      userId: defaultUserId,
      highPriorityDays: 7,
      mediumPriorityDays: 3,
      lowPriorityDays: 1,
      quietHoursEnabled: false,
      quietHoursStart: "22:00",
      quietHoursEnd: "07:00",
      weekendModeEnabled: false,
      soundTone: "Default",
      notificationStyle: "Desktop Popup",
      reminderPrefix: "Don't forget:",
      urgentIndicator: "URGENT:",
      importantIndicator: "Important:",
      reminderIndicator: "Reminder:",
      motivationalEnding: "You've got this!",
    };
    this.reminderSettings.set(defaultUserId, defaultSettings);
    
    const sampleTasks: Task[] = [
      {
        id: randomUUID(),
        userId: defaultUserId,
        title: "Math Assignment",
        type: "Assignment",
        priority: "high",
        duration: 3,
        dueDate: new Date("2024-10-02"),
        location: "Library",
        description: "Complete chapters 5-7 problems",
        reminderEnabled: true,
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        userId: defaultUserId,
        title: "Study Group",
        type: "Study Group",
        priority: "low",
        duration: 2,
        dueDate: new Date("2024-10-08"),
        location: "Student Center",
        description: "Prepare for midterm exam",
        reminderEnabled: false,
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        userId: defaultUserId,
        title: "Project Due",
        type: "Project",
        priority: "high",
        duration: 5,
        dueDate: new Date("2024-10-11"),
        location: "Online Submission",
        description: "Final project submission",
        reminderEnabled: true,
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        userId: defaultUserId,
        title: "Exam Review",
        type: "Review Session",
        priority: "medium",
        duration: 2,
        dueDate: new Date("2024-10-15"),
        location: "Classroom 201",
        description: "Review session before exam",
        reminderEnabled: true,
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        userId: defaultUserId,
        title: "Lab Report",
        type: "Lab Report",
        priority: "medium",
        duration: 3,
        dueDate: new Date("2024-10-22"),
        location: "Science Lab",
        description: "Complete lab report for experiment 3",
        reminderEnabled: false,
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        userId: defaultUserId,
        title: "Presentation",
        type: "Presentation",
        priority: "high",
        duration: 4,
        dueDate: new Date("2024-10-25"),
        location: "Lecture Hall A",
        description: "Group presentation on climate change",
        reminderEnabled: true,
        createdAt: new Date(),
      },
    ];
    
    sampleTasks.forEach(task => this.tasks.set(task.id, task));
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getTasks(userId: string): Promise<Task[]> {
    return Array.from(this.tasks.values())
      .filter((task) => task.userId === userId)
      .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime());
  }

  async getTask(id: string): Promise<Task | undefined> {
    return this.tasks.get(id);
  }

  async createTask(taskData: InsertTask & { userId: string }): Promise<Task> {
    const id = randomUUID();
    const task: Task = {
      id,
      userId: taskData.userId,
      title: taskData.title,
      type: taskData.type,
      priority: taskData.priority,
      duration: taskData.duration,
      dueDate: taskData.dueDate,
      location: taskData.location,
      description: taskData.description,
      reminderEnabled: taskData.reminderEnabled,
      createdAt: new Date(),
    };
    this.tasks.set(id, task);
    return task;
  }

  async updateTask(
    id: string,
    taskData: Partial<InsertTask>
  ): Promise<Task> {
    const existingTask = this.tasks.get(id);
    if (!existingTask) {
      throw new Error("Task not found");
    }

    const updatedTask: Task = {
      ...existingTask,
      ...taskData,
      id,
    };

    this.tasks.set(id, updatedTask);
    return updatedTask;
  }

  async deleteTask(id: string): Promise<void> {
    this.tasks.delete(id);
  }

  async getReminderSettings(userId: string): Promise<ReminderSettings | undefined> {
    return this.reminderSettings.get(userId);
  }

  async upsertReminderSettings(settingsData: Omit<InsertReminderSettings, "userId"> & { userId: string }): Promise<ReminderSettings> {
    const existing = this.reminderSettings.get(settingsData.userId);
    
    const settings: ReminderSettings = {
      id: existing?.id || randomUUID(),
      userId: settingsData.userId,
      highPriorityDays: settingsData.highPriorityDays,
      mediumPriorityDays: settingsData.mediumPriorityDays,
      lowPriorityDays: settingsData.lowPriorityDays,
      quietHoursEnabled: settingsData.quietHoursEnabled,
      quietHoursStart: settingsData.quietHoursStart,
      quietHoursEnd: settingsData.quietHoursEnd,
      weekendModeEnabled: settingsData.weekendModeEnabled,
      soundTone: settingsData.soundTone,
      notificationStyle: settingsData.notificationStyle,
      reminderPrefix: settingsData.reminderPrefix,
      urgentIndicator: settingsData.urgentIndicator,
      importantIndicator: settingsData.importantIndicator,
      reminderIndicator: settingsData.reminderIndicator,
      motivationalEnding: settingsData.motivationalEnding,
    };

    this.reminderSettings.set(settingsData.userId, settings);
    return settings;
  }
}

export const storage = new MemStorage();
