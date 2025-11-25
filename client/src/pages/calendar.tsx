import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import {
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  format,
  isSameMonth,
  isToday,
  addMonths,
  subMonths,
  startOfWeek,
  endOfWeek,
} from "date-fns";
import { ChevronLeft, ChevronRight, Plus, Search, Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { CreateEventDialog } from "@/components/create-event-dialog";
import { TaskDetailDialog } from "@/components/task-detail-dialog";
import type { Task } from "@shared/schema";
import { cn } from "@/lib/utils";
import { queryClient } from "@/lib/queryClient";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

const priorityColors = {
  high: "bg-priority-high/20 text-priority-high border-l-2 border-priority-high",
  medium: "bg-priority-medium/20 text-priority-medium border-l-2 border-priority-medium",
  low: "bg-priority-low/20 text-priority-low border-l-2 border-priority-low",
};

const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const viewOptions = ["Month", "Week", "Day"] as const;

export default function CalendarPage() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedView, setSelectedView] = useState<typeof viewOptions[number]>("Month");
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [taskDetailOpen, setTaskDetailOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const { toast } = useToast();

  const { data: tasks, isLoading } = useQuery<Task[]>({
    queryKey: ["/api/tasks"],
  });

  const createTaskMutation = useMutation({
    mutationFn: (data: any) => apiRequest("POST", "/api/tasks", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/tasks"] });
      toast({
        title: "Success",
        description: "Task created successfully",
      });
    },
  });

  const updateTaskMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) =>
      apiRequest("PUT", `/api/tasks/${id}`, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/tasks"] });
      setEditingTask(null);
      toast({
        title: "Success",
        description: "Task updated successfully",
      });
    },
  });

  const deleteTaskMutation = useMutation({
    mutationFn: (id: string) => apiRequest("DELETE", `/api/tasks/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/tasks"] });
      toast({
        title: "Success",
        description: "Task deleted successfully",
      });
    },
  });

  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const calendarStart = startOfWeek(monthStart);
  const calendarEnd = endOfWeek(monthEnd);

  const calendarDays = eachDayOfInterval({
    start: calendarStart,
    end: calendarEnd,
  });

  const getTasksForDay = (day: Date) => {
    if (!tasks) return [];
    return tasks.filter((task) => {
      const taskDate = new Date(task.dueDate);
      return format(taskDate, "yyyy-MM-dd") === format(day, "yyyy-MM-dd");
    });
  };

  const handleCreateTask = (data: any) => {
    createTaskMutation.mutate({
      ...data,
      dueDate: data.dueDate.toISOString(),
    });
  };

  const handleUpdateTask = (data: any) => {
    if (editingTask) {
      updateTaskMutation.mutate({
        id: editingTask.id,
        data: {
          ...data,
          dueDate: data.dueDate.toISOString(),
        },
      });
    }
  };

  const handleTaskClick = (task: Task) => {
    setSelectedTask(task);
    setTaskDetailOpen(true);
  };

  const handleEditTask = (task: Task) => {
    setTaskDetailOpen(false);
    setEditingTask(task);
    setCreateDialogOpen(true);
  };

  return (
    <div className="h-full flex flex-col">
      <div className="border-b border-border p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-3xl font-display font-bold text-foreground" data-testid="text-page-title">
              Calendar Overview
            </h1>
            <p className="text-sm text-muted-foreground">
              Manage your tasks and deadlines
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search tasks..."
                className="pl-9 w-64"
                data-testid="input-search"
              />
            </div>
            <Button size="icon" variant="outline" data-testid="button-notifications">
              <Bell className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Button
                size="icon"
                variant="outline"
                onClick={() => setCurrentDate(subMonths(currentDate, 1))}
                data-testid="button-prev-month"
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <h2 className="text-xl font-display font-semibold min-w-48 text-center" data-testid="text-current-month">
                {format(currentDate, "MMMM yyyy")}
              </h2>
              <Button
                size="icon"
                variant="outline"
                onClick={() => setCurrentDate(addMonths(currentDate, 1))}
                data-testid="button-next-month"
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {viewOptions.map((view) => (
              <Button
                key={view}
                variant={selectedView === view ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedView(view)}
                data-testid={`button-view-${view.toLowerCase()}`}
              >
                {view}
              </Button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-auto p-6">
        <Card className="p-6">
          <div className="grid grid-cols-7 gap-px bg-border rounded-t-md overflow-hidden">
            {weekDays.map((day) => (
              <div
                key={day}
                className="bg-muted p-3 text-center font-medium text-sm text-muted-foreground"
              >
                {day}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-px bg-border mt-px">
            {isLoading ? (
              Array.from({ length: 35 }).map((_, i) => (
                <div key={i} className="bg-card p-3 min-h-32">
                  <Skeleton className="h-6 w-6 mb-2" />
                  <Skeleton className="h-4 w-full mb-2" />
                  <Skeleton className="h-4 w-3/4" />
                </div>
              ))
            ) : (
              calendarDays.map((day, index) => {
                const dayTasks = getTasksForDay(day);
                const isCurrentMonth = isSameMonth(day, currentDate);
                const isTodayDate = isToday(day);

                return (
                  <div
                    key={index}
                    className={cn(
                      "bg-card p-3 min-h-32 flex flex-col",
                      !isCurrentMonth && "bg-muted/30 text-muted-foreground"
                    )}
                    data-testid={`calendar-day-${format(day, "yyyy-MM-dd")}`}
                  >
                    <div
                      className={cn(
                        "flex items-center justify-center h-6 w-6 rounded-full text-sm mb-2",
                        isTodayDate && "bg-primary text-primary-foreground font-semibold"
                      )}
                    >
                      {format(day, "d")}
                    </div>
                    <div className="space-y-1 flex-1 overflow-hidden">
                      {dayTasks.slice(0, 3).map((task) => (
                        <button
                          key={task.id}
                          onClick={() => handleTaskClick(task)}
                          className={cn(
                            "w-full text-left text-xs px-2 py-1 rounded-md truncate hover-elevate active-elevate-2 transition-all",
                            priorityColors[task.priority as keyof typeof priorityColors]
                          )}
                          data-testid={`task-${task.id}`}
                        >
                          {task.title}
                        </button>
                      ))}
                      {dayTasks.length > 3 && (
                        <p className="text-xs text-muted-foreground px-2">
                          +{dayTasks.length - 3} more
                        </p>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </Card>

        <div className="flex justify-center mt-6">
          <Button
            size="lg"
            onClick={() => {
              setEditingTask(null);
              setCreateDialogOpen(true);
            }}
            className="gap-2"
            data-testid="button-add-event"
          >
            <Plus className="h-5 w-5" />
            Add Event
          </Button>
        </div>
      </div>

      <CreateEventDialog
        open={createDialogOpen}
        onOpenChange={(open) => {
          setCreateDialogOpen(open);
          if (!open) setEditingTask(null);
        }}
        onSubmit={editingTask ? handleUpdateTask : handleCreateTask}
        initialData={
          editingTask
            ? {
                title: editingTask.title,
                type: editingTask.type,
                priority: editingTask.priority as "high" | "medium" | "low",
                duration: editingTask.duration,
                dueDate: new Date(editingTask.dueDate),
                location: editingTask.location || "",
                description: editingTask.description || "",
                reminderEnabled: editingTask.reminderEnabled,
              }
            : undefined
        }
        mode={editingTask ? "edit" : "create"}
      />

      <TaskDetailDialog
        task={selectedTask}
        open={taskDetailOpen}
        onOpenChange={setTaskDetailOpen}
        onEdit={handleEditTask}
        onDelete={(id) => deleteTaskMutation.mutate(id)}
      />
    </div>
  );
}
