import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Bell, Volume2, MessageSquare, Star } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import type { ReminderSettings } from "@shared/schema";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

const reminderSettingsSchema = z.object({
  highPriorityDays: z.number().min(1).max(30),
  mediumPriorityDays: z.number().min(1).max(30),
  lowPriorityDays: z.number().min(1).max(30),
  quietHoursEnabled: z.boolean(),
  quietHoursStart: z.string(),
  quietHoursEnd: z.string(),
  weekendModeEnabled: z.boolean(),
  soundTone: z.string(),
  notificationStyle: z.string(),
  reminderPrefix: z.string(),
  urgentIndicator: z.string(),
  importantIndicator: z.string(),
  reminderIndicator: z.string(),
  motivationalEnding: z.string(),
});

type ReminderSettingsForm = z.infer<typeof reminderSettingsSchema>;

export default function ReminderSettingsPage() {
  const { toast } = useToast();

  const { data: settings, isLoading } = useQuery<ReminderSettings>({
    queryKey: ["/api/reminder-settings"],
  });

  const updateSettingsMutation = useMutation({
    mutationFn: (data: ReminderSettingsForm) =>
      apiRequest("PUT", "/api/reminder-settings", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/reminder-settings"] });
      toast({
        title: "Success",
        description: "Reminder settings updated successfully",
      });
    },
  });

  const form = useForm<ReminderSettingsForm>({
    resolver: zodResolver(reminderSettingsSchema),
    values: settings
      ? {
          highPriorityDays: settings.highPriorityDays,
          mediumPriorityDays: settings.mediumPriorityDays,
          lowPriorityDays: settings.lowPriorityDays,
          quietHoursEnabled: settings.quietHoursEnabled,
          quietHoursStart: settings.quietHoursStart,
          quietHoursEnd: settings.quietHoursEnd,
          weekendModeEnabled: settings.weekendModeEnabled,
          soundTone: settings.soundTone,
          notificationStyle: settings.notificationStyle,
          reminderPrefix: settings.reminderPrefix,
          urgentIndicator: settings.urgentIndicator,
          importantIndicator: settings.importantIndicator,
          reminderIndicator: settings.reminderIndicator,
          motivationalEnding: settings.motivationalEnding,
        }
      : undefined,
  });

  const onSubmit = (data: ReminderSettingsForm) => {
    updateSettingsMutation.mutate(data);
  };

  if (isLoading) {
    return (
      <div className="h-full overflow-auto p-6">
        <Skeleton className="h-8 w-64 mb-6" />
        <div className="space-y-6">
          <Skeleton className="h-64 w-full" />
          <Skeleton className="h-64 w-full" />
          <Skeleton className="h-64 w-full" />
        </div>
      </div>
    );
  }

  return (
    <div className="h-full overflow-auto">
      <div className="border-b border-border p-6">
        <h1 className="text-3xl font-display font-bold text-foreground" data-testid="text-page-title">
          Reminder Settings
        </h1>
        <p className="text-sm text-muted-foreground">
          Customize your notification preferences
        </p>
      </div>

      <div className="p-6">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 max-w-4xl">
            <Card>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Star className="h-5 w-5 text-primary" />
                  <CardTitle>Priority-Based Reminders</CardTitle>
                </div>
                <CardDescription>
                  Set how early you want to receive reminders based on task priority
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4">
                  <div className="flex items-center justify-between p-4 rounded-md bg-priority-high/10">
                    <div className="flex items-center gap-3">
                      <div className="h-3 w-3 rounded-full bg-priority-high" />
                      <FormLabel className="text-base font-medium">High Priority</FormLabel>
                    </div>
                    <FormField
                      control={form.control}
                      name="highPriorityDays"
                      render={({ field }) => (
                        <FormItem>
                          <Select
                            onValueChange={(value) => field.onChange(parseInt(value))}
                            value={field.value?.toString()}
                          >
                            <FormControl>
                              <SelectTrigger className="w-40" data-testid="select-high-priority">
                                <SelectValue />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="1">1 day before</SelectItem>
                              <SelectItem value="3">3 days before</SelectItem>
                              <SelectItem value="7">1 week before</SelectItem>
                              <SelectItem value="14">2 weeks before</SelectItem>
                            </SelectContent>
                          </Select>
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="flex items-center justify-between p-4 rounded-md bg-priority-medium/10">
                    <div className="flex items-center gap-3">
                      <div className="h-3 w-3 rounded-full bg-priority-medium" />
                      <FormLabel className="text-base font-medium">Medium Priority</FormLabel>
                    </div>
                    <FormField
                      control={form.control}
                      name="mediumPriorityDays"
                      render={({ field }) => (
                        <FormItem>
                          <Select
                            onValueChange={(value) => field.onChange(parseInt(value))}
                            value={field.value?.toString()}
                          >
                            <FormControl>
                              <SelectTrigger className="w-40" data-testid="select-medium-priority">
                                <SelectValue />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="1">1 day before</SelectItem>
                              <SelectItem value="3">3 days before</SelectItem>
                              <SelectItem value="7">1 week before</SelectItem>
                            </SelectContent>
                          </Select>
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="flex items-center justify-between p-4 rounded-md bg-priority-low/10">
                    <div className="flex items-center gap-3">
                      <div className="h-3 w-3 rounded-full bg-priority-low" />
                      <FormLabel className="text-base font-medium">Low Priority</FormLabel>
                    </div>
                    <FormField
                      control={form.control}
                      name="lowPriorityDays"
                      render={({ field }) => (
                        <FormItem>
                          <Select
                            onValueChange={(value) => field.onChange(parseInt(value))}
                            value={field.value?.toString()}
                          >
                            <FormControl>
                              <SelectTrigger className="w-40" data-testid="select-low-priority">
                                <SelectValue />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="1">1 day before</SelectItem>
                              <SelectItem value="3">3 days before</SelectItem>
                              <SelectItem value="7">1 week before</SelectItem>
                            </SelectContent>
                          </Select>
                        </FormItem>
                      )}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Bell className="h-5 w-5 text-primary" />
                  <CardTitle>Silence Options</CardTitle>
                </div>
                <CardDescription>
                  Configure when to silence reminder notifications
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <FormField
                  control={form.control}
                  name="quietHoursEnabled"
                  render={({ field }) => (
                    <FormItem className="flex items-center justify-between rounded-md border border-border p-4">
                      <div className="space-y-0.5">
                        <FormLabel className="text-base">Quiet Hours</FormLabel>
                        <FormDescription>
                          No notifications during specified hours
                        </FormDescription>
                      </div>
                      <FormControl>
                        <Switch
                          checked={field.value}
                          onCheckedChange={field.onChange}
                          data-testid="switch-quiet-hours"
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />

                {form.watch("quietHoursEnabled") && (
                  <div className="flex items-center gap-4 ml-4">
                    <FormField
                      control={form.control}
                      name="quietHoursStart"
                      render={({ field }) => (
                        <FormItem className="flex-1">
                          <FormLabel>From</FormLabel>
                          <FormControl>
                            <Input
                              type="time"
                              {...field}
                              data-testid="input-quiet-hours-start"
                            />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                    <span className="text-muted-foreground pt-8">to</span>
                    <FormField
                      control={form.control}
                      name="quietHoursEnd"
                      render={({ field }) => (
                        <FormItem className="flex-1">
                          <FormLabel>To</FormLabel>
                          <FormControl>
                            <Input
                              type="time"
                              {...field}
                              data-testid="input-quiet-hours-end"
                            />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                  </div>
                )}

                <FormField
                  control={form.control}
                  name="weekendModeEnabled"
                  render={({ field }) => (
                    <FormItem className="flex items-center justify-between rounded-md border border-border p-4">
                      <div className="space-y-0.5">
                        <FormLabel className="text-base">Weekend Mode</FormLabel>
                        <FormDescription>
                          Reduce notifications on weekends
                        </FormDescription>
                      </div>
                      <FormControl>
                        <Switch
                          checked={field.value}
                          onCheckedChange={field.onChange}
                          data-testid="switch-weekend-mode"
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Volume2 className="h-5 w-5 text-primary" />
                  <CardTitle>Sound & Notification Style</CardTitle>
                </div>
                <CardDescription>
                  Customize reminder sounds and notification appearance
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="soundTone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Sound Tone</FormLabel>
                        <FormControl>
                          <RadioGroup
                            onValueChange={field.onChange}
                            value={field.value}
                            className="space-y-3"
                          >
                            {["Default", "Gentle Chime", "Bell", "Silent"].map((tone) => (
                              <div key={tone} className="flex items-center space-x-2">
                                <RadioGroupItem
                                  value={tone}
                                  id={`sound-${tone}`}
                                  data-testid={`radio-sound-${tone.toLowerCase().replace(/\s+/g, '-')}`}
                                />
                                <Label htmlFor={`sound-${tone}`} className="cursor-pointer">
                                  {tone}
                                </Label>
                              </div>
                            ))}
                          </RadioGroup>
                        </FormControl>
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="notificationStyle"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Notification Style</FormLabel>
                        <FormControl>
                          <RadioGroup
                            onValueChange={field.onChange}
                            value={field.value}
                            className="space-y-3"
                          >
                            {[
                              "Desktop Popup",
                              "Banner Notification",
                              "Minimal Alert",
                              "System Tray Only",
                            ].map((style) => (
                              <div key={style} className="flex items-center space-x-2">
                                <RadioGroupItem
                                  value={style}
                                  id={`style-${style}`}
                                  data-testid={`radio-style-${style.toLowerCase().replace(/\s+/g, '-')}`}
                                />
                                <Label htmlFor={`style-${style}`} className="cursor-pointer">
                                  {style}
                                </Label>
                              </div>
                            ))}
                          </RadioGroup>
                        </FormControl>
                      </FormItem>
                    )}
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <MessageSquare className="h-5 w-5 text-primary" />
                  <CardTitle>Custom Reminder Text</CardTitle>
                </div>
                <CardDescription>
                  Personalize the text that appears in your reminder notifications
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <FormField
                  control={form.control}
                  name="reminderPrefix"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Reminder Prefix</FormLabel>
                      <FormDescription>
                        This text will appear before your task name
                      </FormDescription>
                      <FormControl>
                        <Input
                          placeholder="Don't forget:"
                          {...field}
                          data-testid="input-reminder-prefix"
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />

                <Separator />

                <div>
                  <FormLabel className="mb-3 block">Urgency Indicators</FormLabel>
                  <div className="grid md:grid-cols-3 gap-4">
                    <FormField
                      control={form.control}
                      name="urgentIndicator"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-xs text-priority-high">
                            High Priority
                          </FormLabel>
                          <FormControl>
                            <Input
                              placeholder="URGENT:"
                              {...field}
                              data-testid="input-urgent-indicator"
                            />
                          </FormControl>
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="importantIndicator"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-xs text-priority-medium">
                            Medium Priority
                          </FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Important:"
                              {...field}
                              data-testid="input-important-indicator"
                            />
                          </FormControl>
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="reminderIndicator"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-xs text-priority-low">
                            Low Priority
                          </FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Reminder:"
                              {...field}
                              data-testid="input-reminder-indicator"
                            />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                  </div>
                </div>

                <Separator />

                <FormField
                  control={form.control}
                  name="motivationalEnding"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Motivational Ending</FormLabel>
                      <FormDescription>
                        This text will appear at the end of reminders
                      </FormDescription>
                      <FormControl>
                        <Input
                          placeholder="You've got this!"
                          {...field}
                          data-testid="input-motivational-ending"
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />

                <div className="p-4 rounded-md bg-accent/50 mt-4">
                  <p className="text-sm font-medium mb-2">Preview</p>
                  <p className="text-sm text-muted-foreground">
                    {form.watch("reminderPrefix")} {form.watch("urgentIndicator")}{" "}
                    Complete Math Assignment. {form.watch("motivationalEnding")}
                  </p>
                </div>
              </CardContent>
            </Card>

            <div className="flex justify-end">
              <Button
                type="submit"
                size="lg"
                disabled={updateSettingsMutation.isPending}
                data-testid="button-save-settings"
              >
                {updateSettingsMutation.isPending ? "Saving..." : "Save Settings"}
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </div>
  );
}
