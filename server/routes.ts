import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertTaskSchema, insertReminderSettingsSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  app.get("/api/tasks", async (req, res) => {
    try {
      const userId = "user-1";
      const tasks = await storage.getTasks(userId);
      const serializedTasks = tasks.map(task => ({
        ...task,
        dueDate: task.dueDate.toISOString(),
        createdAt: task.createdAt.toISOString(),
      }));
      res.json(serializedTasks);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch tasks" });
    }
  });

  app.get("/api/tasks/:id", async (req, res) => {
    try {
      const task = await storage.getTask(req.params.id);
      if (!task) {
        return res.status(404).json({ error: "Task not found" });
      }
      const serializedTask = {
        ...task,
        dueDate: task.dueDate.toISOString(),
        createdAt: task.createdAt.toISOString(),
      };
      res.json(serializedTask);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch task" });
    }
  });

  app.post("/api/tasks", async (req, res) => {
    try {
      const validatedData = insertTaskSchema.parse(req.body);
      const task = await storage.createTask({
        ...validatedData,
        userId: "user-1",
      });
      const serializedTask = {
        ...task,
        dueDate: task.dueDate.toISOString(),
        createdAt: task.createdAt.toISOString(),
      };
      res.status(201).json(serializedTask);
    } catch (error) {
      console.error("Task creation error:", error);
      res.status(400).json({ error: "Invalid task data" });
    }
  });

  app.put("/api/tasks/:id", async (req, res) => {
    try {
      const partialSchema = insertTaskSchema.omit({ userId: true }).partial();
      const validatedData = partialSchema.parse(req.body);
      const task = await storage.updateTask(req.params.id, validatedData);
      const serializedTask = {
        ...task,
        dueDate: task.dueDate.toISOString(),
        createdAt: task.createdAt.toISOString(),
      };
      res.json(serializedTask);
    } catch (error) {
      if (error instanceof Error && error.message === "Task not found") {
        return res.status(404).json({ error: "Task not found" });
      }
      console.error("Task update error:", error);
      res.status(400).json({ error: "Failed to update task" });
    }
  });

  app.delete("/api/tasks/:id", async (req, res) => {
    try {
      await storage.deleteTask(req.params.id);
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete task" });
    }
  });

  app.get("/api/reminder-settings", async (req, res) => {
    try {
      const userId = "user-1";
      const settings = await storage.getReminderSettings(userId);
      if (!settings) {
        return res.status(404).json({ error: "Settings not found" });
      }
      res.json(settings);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch settings" });
    }
  });

  app.put("/api/reminder-settings", async (req, res) => {
    try {
      const { userId: _userId, ...bodyWithoutUserId } = req.body;
      const validatedData = insertReminderSettingsSchema.parse(bodyWithoutUserId);
      const settings = await storage.upsertReminderSettings({
        ...validatedData,
        userId: "user-1",
      });
      res.json(settings);
    } catch (error) {
      console.error("Reminder settings update error:", error);
      res.status(400).json({ error: "Invalid settings data" });
    }
  });

  app.get("/api/analytics/workload", async (req, res) => {
    try {
      const userId = "user-1";
      const tasks = await storage.getTasks(userId);
      
      const workloadData = {
        dailyDistribution: calculateDailyDistribution(tasks),
        peakHours: calculatePeakHours(tasks),
        avgDailyLoad: calculateAvgDailyLoad(tasks),
        efficiencyScore: calculateEfficiencyScore(tasks),
        weeklyHeatmap: calculateWeeklyHeatmap(tasks),
      };
      
      res.json(workloadData);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch analytics" });
    }
  });

  app.get("/api/analytics/suggestions", async (req, res) => {
    try {
      const userId = "user-1";
      const tasks = await storage.getTasks(userId);
      
      const suggestions = generateOptimizationSuggestions(tasks);
      res.json(suggestions);
    } catch (error) {
      res.status(500).json({ error: "Failed to generate suggestions" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}

function getPriorityWeight(priority: string): number {
  switch (priority) {
    case "high": return 3;
    case "medium": return 2;
    case "low": return 1;
    default: return 1;
  }
}

function isDateOnly(date: Date): boolean {
  return date.getHours() === 0 && date.getMinutes() === 0 && date.getSeconds() === 0;
}

function normalizeHour(date: Date): number {
  return isDateOnly(date) ? 12 : date.getHours();
}

interface SlotConfig {
  label: string;
  hourStart: number;
  hourEnd: number;
}

interface SlotDistribution {
  dayIndex: number;
  slotIndex: number;
  load: number;
}

function distributeTaskLoad(
  task: any,
  slotConfig: SlotConfig[],
  startDayIndex: number
): SlotDistribution[] {
  const hour = normalizeHour(new Date(task.dueDate));
  const priorityWeight = getPriorityWeight(task.priority);
  const weightedLoad = task.duration * priorityWeight;
  const totalDurationMinutes = task.duration * 60;
  
  let startSlotIndex = slotConfig.findIndex(slot => 
    hour >= slot.hourStart && hour < slot.hourEnd
  );
  
  if (startSlotIndex === -1) {
    startSlotIndex = hour < slotConfig[0].hourStart ? 0 : slotConfig.length - 1;
  }
  
  const distributions: SlotDistribution[] = [];
  let remainingMinutes = totalDurationMinutes;
  let currentDayIndex = startDayIndex;
  let currentSlotIndex = startSlotIndex;
  
  while (remainingMinutes > 0) {
    if (currentSlotIndex >= slotConfig.length) {
      currentDayIndex = (currentDayIndex + 1) % 7;
      currentSlotIndex = 0;
    }
    
    const slot = slotConfig[currentSlotIndex];
    if (!slot) break;
    
    const slotDurationMinutes = (slot.hourEnd - slot.hourStart) * 60;
    const overlapMinutes = Math.min(slotDurationMinutes, remainingMinutes);
    const slotLoad = weightedLoad * (overlapMinutes / totalDurationMinutes);
    
    distributions.push({
      dayIndex: currentDayIndex,
      slotIndex: currentSlotIndex,
      load: slotLoad,
    });
    
    remainingMinutes -= overlapMinutes;
    currentSlotIndex++;
  }
  
  return distributions;
}

function calculateDailyDistribution(tasks: any[]) {
  const timeSlots: SlotConfig[] = [
    { label: "6 AM", hourStart: 6, hourEnd: 8 },
    { label: "8 AM", hourStart: 8, hourEnd: 10 },
    { label: "10 AM", hourStart: 10, hourEnd: 12 },
    { label: "12 PM", hourStart: 12, hourEnd: 14 },
    { label: "2 PM", hourStart: 14, hourEnd: 16 },
    { label: "4 PM", hourStart: 16, hourEnd: 18 },
    { label: "6 PM", hourStart: 18, hourEnd: 20 },
    { label: "8 PM", hourStart: 20, hourEnd: 22 },
    { label: "10 PM", hourStart: 22, hourEnd: 24 },
  ];
  
  const now = new Date();
  const weekFromNow = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
  const upcomingTasks = tasks.filter((task: any) => {
    const dueDate = new Date(task.dueDate);
    return dueDate >= now && dueDate <= weekFromNow;
  });

  const loadByDayAndSlot: { [dayIndex: number]: number[] } = {};
  for (let i = 0; i < 7; i++) {
    loadByDayAndSlot[i] = timeSlots.map(() => 0);
  }

  upcomingTasks.forEach((task: any) => {
    const dueDate = new Date(task.dueDate);
    const dayIndex = dueDate.getDay();
    const mappedDayIndex = dayIndex === 0 ? 6 : dayIndex - 1;
    
    const distributions = distributeTaskLoad(task, timeSlots, mappedDayIndex);
    
    distributions.forEach(dist => {
      if (loadByDayAndSlot[dist.dayIndex] && dist.slotIndex < timeSlots.length) {
        loadByDayAndSlot[dist.dayIndex][dist.slotIndex] += dist.load;
      }
    });
  });

  const aggregatedLoad = timeSlots.map(() => 0);
  for (let day = 0; day < 7; day++) {
    for (let slot = 0; slot < timeSlots.length; slot++) {
      aggregatedLoad[slot] += loadByDayAndSlot[day][slot];
    }
  }

  return timeSlots.map((slot, index) => ({
    time: slot.label,
    intensity: Math.round(aggregatedLoad[index] * 10) / 10,
  }));
}

function calculatePeakHours(tasks: any[]) {
  const now = new Date();
  const weekFromNow = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
  const upcomingTasks = tasks.filter(task => {
    const dueDate = new Date(task.dueDate);
    return dueDate >= now && dueDate <= weekFromNow;
  });

  if (upcomingTasks.length === 0) return "No upcoming tasks";

  const hourCounts: { [key: number]: number } = {};
  upcomingTasks.forEach(task => {
    const dueDate = new Date(task.dueDate);
    let hour = dueDate.getHours();
    
    if (isDateOnly(dueDate)) {
      hour = 12;
    }
    
    const priorityWeight = getPriorityWeight(task.priority);
    hourCounts[hour] = (hourCounts[hour] || 0) + (task.duration * priorityWeight);
  });

  const peakHour = Object.entries(hourCounts).sort((a, b) => b[1] - a[1])[0];
  if (!peakHour) return "2:00 - 4:00 PM";

  const startHour = parseInt(peakHour[0]);
  const endHour = (startHour + 2) % 24;
  
  const formatHour = (h: number) => {
    if (h === 0) return "12:00 AM";
    if (h === 12) return "12:00 PM";
    if (h < 12) return `${h}:00 AM`;
    return `${h - 12}:00 PM`;
  };

  return `${formatHour(startHour)} - ${formatHour(endHour)}`;
}

function calculateAvgDailyLoad(tasks: any[]) {
  const now = new Date();
  const weekFromNow = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
  const upcomingTasks = tasks.filter(task => {
    const dueDate = new Date(task.dueDate);
    return dueDate >= now && dueDate <= weekFromNow;
  });

  const totalHours = upcomingTasks.reduce((sum, task) => sum + task.duration, 0);
  return Math.round((totalHours / 7) * 10) / 10;
}

function calculateEfficiencyScore(tasks: any[]) {
  if (tasks.length === 0) return 85;

  const now = new Date();
  const highPriorityTasks = tasks.filter(t => t.priority === "high");
  const upcomingTasks = tasks.filter(task => {
    const dueDate = new Date(task.dueDate);
    return dueDate >= now;
  });

  let score = 85;

  if (highPriorityTasks.length > 5) {
    score -= 15;
  } else if (highPriorityTasks.length > 3) {
    score -= 8;
  }

  const avgLoad = calculateAvgDailyLoad(tasks);
  if (avgLoad > 10) {
    score -= 10;
  } else if (avgLoad > 8) {
    score -= 5;
  } else if (avgLoad >= 6 && avgLoad <= 8) {
    score += 5;
  }

  const ratio = upcomingTasks.length / Math.max(tasks.length, 1);
  if (ratio > 0.8) {
    score += 10;
  }

  return Math.max(0, Math.min(100, score));
}

function calculateWeeklyHeatmap(tasks: any[]) {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const timeSlotConfig: SlotConfig[] = [
    { label: "6 AM", hourStart: 6, hourEnd: 9 },
    { label: "9 AM", hourStart: 9, hourEnd: 12 },
    { label: "12 PM", hourStart: 12, hourEnd: 15 },
    { label: "3 PM", hourStart: 15, hourEnd: 18 },
    { label: "6 PM", hourStart: 18, hourEnd: 21 },
    { label: "9 PM", hourStart: 21, hourEnd: 24 },
  ];
  
  const heatmap = days.map(day => {
    const dayData: any = { day };
    timeSlotConfig.forEach(slot => {
      dayData[slot.label] = 0;
    });
    return dayData;
  });

  const now = new Date();
  const weekFromNow = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
  
  tasks.forEach((task: any) => {
    const dueDate = new Date(task.dueDate);
    if (dueDate >= now && dueDate <= weekFromNow) {
      const dayIndex = dueDate.getDay();
      const mappedDayIndex = dayIndex === 0 ? 6 : dayIndex - 1;
      
      const distributions = distributeTaskLoad(task, timeSlotConfig, mappedDayIndex);
      
      distributions.forEach(dist => {
        if (heatmap[dist.dayIndex] && timeSlotConfig[dist.slotIndex]) {
          heatmap[dist.dayIndex][timeSlotConfig[dist.slotIndex].label] += dist.load;
        }
      });
    }
  });

  return heatmap.map(day => {
    const result: any = { day: day.day };
    timeSlotConfig.forEach(slot => {
      result[slot.label] = Math.round(day[slot.label] * 10) / 10;
    });
    return result;
  });
}

function generateOptimizationSuggestions(tasks: any[]) {
  const suggestions = [];
  let id = 1;

  const highPriorityTasks = tasks.filter(t => t.priority === "high");
  if (highPriorityTasks.length > 3) {
    suggestions.push({
      id: id++,
      title: "Too Many High Priority Tasks",
      description: `You have ${highPriorityTasks.length} high priority tasks. Consider reprioritizing some to medium to reduce stress.`,
      type: "priority",
    });
  }

  const totalWorkload = tasks.reduce((sum, task) => sum + task.duration, 0);
  if (totalWorkload > 40) {
    suggestions.push({
      id: id++,
      title: "Redistribute Peak Load",
      description: "Your workload exceeds 40 hours this week. Consider moving some tasks to next week or breaking them into smaller chunks.",
      type: "redistribute",
    });
  }

  const now = new Date();
  const immediateTasks = tasks.filter(task => {
    const dueDate = new Date(task.dueDate);
    const daysUntilDue = Math.ceil((dueDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
    return daysUntilDue <= 2 && task.duration >= 3;
  });

  if (immediateTasks.length > 2) {
    suggestions.push({
      id: id++,
      title: "Extend Break Time",
      description: `You have ${immediateTasks.length} tasks due soon with 3+ hour duration. Add 15-minute breaks between intensive tasks to maintain productivity.`,
      type: "break",
    });
  }

  const taskTypes = tasks.reduce((acc: any, task) => {
    acc[task.type] = (acc[task.type] || 0) + 1;
    return acc;
  }, {});

  const duplicateTypes = Object.entries(taskTypes).filter(([_, count]) => (count as number) >= 2);
  if (duplicateTypes.length > 0) {
    suggestions.push({
      id: id++,
      title: "Group Similar Tasks",
      description: "You have multiple tasks of the same type. Batch similar activities together to reduce context switching and improve focus.",
      type: "group",
    });
  }

  if (suggestions.length === 0) {
    suggestions.push({
      id: 1,
      title: "Well Balanced Schedule",
      description: "Your workload is well distributed. Keep up the good work and maintain regular breaks for optimal productivity.",
      type: "positive",
    });
  }

  return suggestions;
}
