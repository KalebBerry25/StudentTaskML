import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Star, AlertCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function TaskPrioritySettingsPage() {
  return (
    <div className="h-full overflow-auto">
      <div className="border-b border-border p-6">
        <h1 className="text-3xl font-display font-bold text-foreground" data-testid="text-page-title">
          Task Priority Settings
        </h1>
        <p className="text-sm text-muted-foreground">
          Understand and manage task priority levels
        </p>
      </div>

      <div className="p-6 space-y-6 max-w-4xl">
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Star className="h-5 w-5 text-primary" />
              <CardTitle>Priority Level Guidelines</CardTitle>
            </div>
            <CardDescription>
              How to categorize your tasks effectively
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <div className="p-4 rounded-md bg-priority-high/10 border-l-4 border-priority-high">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-semibold text-priority-high">High Priority</h3>
                  <Badge className="bg-priority-high text-white">Critical</Badge>
                </div>
                <div className="space-y-2 text-sm">
                  <p className="font-medium">Use for tasks that are:</p>
                  <ul className="list-disc list-inside space-y-1 text-muted-foreground ml-2">
                    <li>Due within 1-3 days</li>
                    <li>Critical for your academic success (exams, major projects)</li>
                    <li>Time-sensitive with strict deadlines</li>
                    <li>Required for passing a course or graduation</li>
                  </ul>
                  <p className="text-xs text-muted-foreground mt-3">
                    <strong>Reminder:</strong> You'll be notified 1 week before by default
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-md bg-priority-medium/10 border-l-4 border-priority-medium">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-semibold text-priority-medium">Medium Priority</h3>
                  <Badge className="bg-priority-medium text-white">Important</Badge>
                </div>
                <div className="space-y-2 text-sm">
                  <p className="font-medium">Use for tasks that are:</p>
                  <ul className="list-disc list-inside space-y-1 text-muted-foreground ml-2">
                    <li>Due within 1-2 weeks</li>
                    <li>Regular assignments and homework</li>
                    <li>Study sessions for upcoming quizzes</li>
                    <li>Group project meetings</li>
                  </ul>
                  <p className="text-xs text-muted-foreground mt-3">
                    <strong>Reminder:</strong> You'll be notified 3 days before by default
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-md bg-priority-low/10 border-l-4 border-priority-low">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-semibold text-priority-low">Low Priority</h3>
                  <Badge className="bg-priority-low text-white">Flexible</Badge>
                </div>
                <div className="space-y-2 text-sm">
                  <p className="font-medium">Use for tasks that are:</p>
                  <ul className="list-disc list-inside space-y-1 text-muted-foreground ml-2">
                    <li>Due in more than 2 weeks</li>
                    <li>Optional or extra credit assignments</li>
                    <li>Review sessions or additional practice</li>
                    <li>Personal learning goals</li>
                  </ul>
                  <p className="text-xs text-muted-foreground mt-3">
                    <strong>Reminder:</strong> You'll be notified 1 day before by default
                  </p>
                </div>
              </div>
            </div>

            <Separator />

            <div className="flex items-start gap-3 p-4 rounded-md bg-accent/50">
              <AlertCircle className="h-5 w-5 text-primary mt-0.5" />
              <div className="space-y-2">
                <h4 className="font-semibold text-sm">Pro Tips for Prioritization</h4>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>
                    <strong>Be realistic:</strong> Not everything can be high priority. Limit high-priority tasks to truly urgent items.
                  </li>
                  <li>
                    <strong>Review weekly:</strong> Update task priorities as deadlines approach or circumstances change.
                  </li>
                  <li>
                    <strong>Balance workload:</strong> Use the Workload Analytics page to visualize and optimize your task distribution.
                  </li>
                  <li>
                    <strong>Plan ahead:</strong> Create low-priority tasks for long-term assignments, then increase priority as deadlines near.
                  </li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Color Scheme</CardTitle>
            <CardDescription>
              Visual indicators used throughout the application
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center gap-4">
                <div className="h-8 w-8 rounded-md bg-priority-high" />
                <div className="flex-1">
                  <p className="font-medium text-sm">High Priority</p>
                  <p className="text-xs text-muted-foreground">Red indicates urgent or critical tasks</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="h-8 w-8 rounded-md bg-priority-medium" />
                <div className="flex-1">
                  <p className="font-medium text-sm">Medium Priority</p>
                  <p className="text-xs text-muted-foreground">Yellow indicates important tasks</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="h-8 w-8 rounded-md bg-priority-low" />
                <div className="flex-1">
                  <p className="font-medium text-sm">Low Priority</p>
                  <p className="text-xs text-muted-foreground">Green indicates flexible or optional tasks</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
