import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { Clock, TrendingUp, Trophy, Lightbulb, ArrowUpDown, GripVertical } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

const workloadData = [
  { time: "6 AM", intensity: 2 },
  { time: "8 AM", intensity: 3 },
  { time: "10 AM", intensity: 5 },
  { time: "12 PM", intensity: 7 },
  { time: "2 PM", intensity: 9 },
  { time: "4 PM", intensity: 8 },
  { time: "6 PM", intensity: 6 },
  { time: "8 PM", intensity: 4 },
  { time: "10 PM", intensity: 2 },
];

const heatmapData = [
  { day: "Mon", "6 AM": 3, "9 AM": 5, "12 PM": 7, "3 PM": 8, "6 PM": 6, "9 PM": 4 },
  { day: "Tue", "6 AM": 2, "9 AM": 6, "12 PM": 9, "3 PM": 8, "6 PM": 7, "9 PM": 5 },
  { day: "Wed", "6 AM": 4, "9 AM": 7, "12 PM": 8, "3 PM": 7, "6 PM": 5, "9 PM": 3 },
  { day: "Thu", "6 AM": 3, "9 AM": 8, "12 PM": 9, "3 PM": 9, "6 PM": 6, "9 PM": 4 },
  { day: "Fri", "6 AM": 2, "9 AM": 5, "12 PM": 8, "3 PM": 7, "6 PM": 8, "9 PM": 6 },
  { day: "Sat", "6 AM": 1, "9 AM": 3, "12 PM": 5, "3 PM": 6, "6 PM": 7, "9 PM": 5 },
  { day: "Sun", "6 AM": 1, "9 AM": 2, "12 PM": 4, "3 PM": 5, "6 PM": 6, "9 PM": 4 },
];

const suggestions = [
  {
    id: 1,
    title: "Redistribute Peak Load",
    description: "Move 2 tasks from 2-4 PM to morning hours (8-10 AM) to balance workload",
    color: "bg-blue-500/10 text-blue-700 dark:text-blue-300 border-l-2 border-blue-500",
  },
  {
    id: 2,
    title: "Extend Break Time",
    description: "Add 15-minute breaks between intensive tasks to maintain productivity",
    color: "bg-green-500/10 text-green-700 dark:text-green-300 border-l-2 border-green-500",
  },
  {
    id: 3,
    title: "Group Similar Tasks",
    description: "Batch similar activities together to reduce context switching",
    color: "bg-purple-500/10 text-purple-700 dark:text-purple-300 border-l-2 border-purple-500",
  },
];

const quickRearrangeTasks = [
  { id: 1, name: "Math Assignment", time: "2:00 PM", priority: "high" },
  { id: 2, name: "Lab Report", time: "3:30 PM", priority: "medium" },
  { id: 3, name: "Study Group", time: "4:00 PM", priority: "low" },
];

export default function WorkloadAnalyticsPage() {
  const [timeRange, setTimeRange] = useState("This Week");

  return (
    <div className="h-full overflow-auto">
      <div className="border-b border-border p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-display font-bold text-foreground" data-testid="text-page-title">
              Workload Analytics
            </h1>
            <p className="text-sm text-muted-foreground">
              Analyze and optimize your daily workload patterns
            </p>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-display font-semibold">Daily Workload Distribution</h2>
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-40" data-testid="select-time-range">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="This Week">This Week</SelectItem>
              <SelectItem value="Last Week">Last Week</SelectItem>
              <SelectItem value="This Month">This Month</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="text-lg">Workload Intensity Over Time</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={workloadData}>
                  <defs>
                    <linearGradient id="colorIntensity" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" />
                  <YAxis stroke="hsl(var(--muted-foreground))" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--popover))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "6px",
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="intensity"
                    stroke="hsl(var(--primary))"
                    strokeWidth={2}
                    fill="url(#colorIntensity)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Peak Hours</CardTitle>
                <Clock className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-primary" data-testid="text-peak-hours">2:00 - 4:00 PM</div>
                <p className="text-xs text-muted-foreground mt-1">Highest workload period</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Avg Daily Load</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold" data-testid="text-avg-load">7.2 hrs</div>
                <p className="text-xs text-muted-foreground mt-1">Per day this week</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Efficiency Score</CardTitle>
                <Trophy className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-green-600 dark:text-green-400" data-testid="text-efficiency">82%</div>
                <p className="text-xs text-muted-foreground mt-1">Above average</p>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Lightbulb className="h-5 w-5 text-primary" />
                <CardTitle>Optimization Suggestions</CardTitle>
              </div>
              <CardDescription>AI-powered recommendations for your schedule</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {suggestions.map((suggestion) => (
                <div
                  key={suggestion.id}
                  className={`p-4 rounded-md ${suggestion.color}`}
                  data-testid={`suggestion-${suggestion.id}`}
                >
                  <h4 className="font-semibold text-sm mb-1">{suggestion.title}</h4>
                  <p className="text-xs opacity-90">{suggestion.description}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <ArrowUpDown className="h-5 w-5 text-primary" />
                <CardTitle>Quick Rearrange</CardTitle>
              </div>
              <CardDescription>Drag to reorder tasks for optimal scheduling</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              {quickRearrangeTasks.map((task) => (
                <div
                  key={task.id}
                  className="flex items-center gap-3 p-3 rounded-md bg-accent/50 hover-elevate cursor-move"
                  data-testid={`rearrange-task-${task.id}`}
                >
                  <GripVertical className="h-4 w-4 text-muted-foreground" />
                  <div className="flex-1">
                    <p className="text-sm font-medium">{task.name}</p>
                    <p className="text-xs text-muted-foreground">{task.time}</p>
                  </div>
                  <Badge
                    variant="outline"
                    className={
                      task.priority === "high"
                        ? "bg-priority-high/10 text-priority-high"
                        : task.priority === "medium"
                        ? "bg-priority-medium/10 text-priority-medium"
                        : "bg-priority-low/10 text-priority-low"
                    }
                  >
                    {task.priority}
                  </Badge>
                </div>
              ))}
              <Button className="w-full mt-4" data-testid="button-apply-changes">
                Apply Changes
              </Button>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Weekly Workload Heatmap</CardTitle>
            <CardDescription>
              Visualize your task distribution throughout the week
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={heatmapData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis type="number" stroke="hsl(var(--muted-foreground))" />
                <YAxis dataKey="day" type="category" stroke="hsl(var(--muted-foreground))" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--popover))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "6px",
                  }}
                />
                <Legend />
                <Bar dataKey="6 AM" stackId="a" fill="hsl(var(--chart-1))" />
                <Bar dataKey="9 AM" stackId="a" fill="hsl(var(--chart-2))" />
                <Bar dataKey="12 PM" stackId="a" fill="hsl(var(--chart-3))" />
                <Bar dataKey="3 PM" stackId="a" fill="hsl(var(--chart-4))" />
                <Bar dataKey="6 PM" stackId="a" fill="hsl(var(--chart-5))" />
                <Bar dataKey="9 PM" stackId="a" fill="hsl(var(--chart-1))" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
