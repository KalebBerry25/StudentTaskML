import { format } from "date-fns";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, MapPin, FileText, Edit, Trash2 } from "lucide-react";
import type { Task } from "@shared/schema";

interface TaskDetailDialogProps {
  task: Task | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onEdit: (task: Task) => void;
  onDelete: (taskId: string) => void;
}

const priorityColors = {
  high: "bg-priority-high/10 text-priority-high border-priority-high/20",
  medium: "bg-priority-medium/10 text-priority-medium border-priority-medium/20",
  low: "bg-priority-low/10 text-priority-low border-priority-low/20",
};

export function TaskDetailDialog({
  task,
  open,
  onOpenChange,
  onEdit,
  onDelete,
}: TaskDetailDialogProps) {
  if (!task) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <DialogTitle className="text-2xl font-display mb-2" data-testid="text-task-title">
                {task.title}
              </DialogTitle>
              <div className="flex items-center gap-2 flex-wrap">
                <Badge variant="outline" className="capitalize" data-testid="badge-task-type">
                  {task.type}
                </Badge>
                <Badge
                  variant="outline"
                  className={priorityColors[task.priority as keyof typeof priorityColors]}
                  data-testid="badge-task-priority"
                >
                  {task.priority} Priority
                </Badge>
                {task.reminderEnabled && (
                  <Badge variant="outline" data-testid="badge-reminder-enabled">
                    Reminder On
                  </Badge>
                )}
              </div>
            </div>
            <div className="flex gap-2">
              <Button
                size="icon"
                variant="outline"
                onClick={() => onEdit(task)}
                data-testid="button-edit-task"
              >
                <Edit className="h-4 w-4" />
              </Button>
              <Button
                size="icon"
                variant="outline"
                onClick={() => {
                  onDelete(task.id);
                  onOpenChange(false);
                }}
                data-testid="button-delete-task"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-4 mt-4">
          <div className="flex items-center gap-3 text-sm">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <span className="font-medium">Due Date:</span>
            <span data-testid="text-due-date">{format(new Date(task.dueDate), "MMMM d, yyyy")}</span>
          </div>

          <div className="flex items-center gap-3 text-sm">
            <Clock className="h-4 w-4 text-muted-foreground" />
            <span className="font-medium">Duration:</span>
            <span data-testid="text-duration">{task.duration} hours</span>
          </div>

          {task.location && (
            <div className="flex items-center gap-3 text-sm">
              <MapPin className="h-4 w-4 text-muted-foreground" />
              <span className="font-medium">Location:</span>
              <span data-testid="text-location">{task.location}</span>
            </div>
          )}

          {task.description && (
            <div className="space-y-2">
              <div className="flex items-center gap-3 text-sm font-medium">
                <FileText className="h-4 w-4 text-muted-foreground" />
                Description:
              </div>
              <p className="text-sm text-muted-foreground pl-7" data-testid="text-description">
                {task.description}
              </p>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
