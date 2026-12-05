"use client"

import { useState } from "react"
import { toast } from "sonner"
import { Check, Code2, Sparkles } from "lucide-react"

import { ThemeToggle } from "@/components/layout/theme-toggle"
import { Avatar } from "@/components/ui/avatar"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"

function Section({
  title,
  description,
  children,
}: {
  title: string
  description: string
  children: React.ReactNode
}) {
  return (
    <section className="space-y-4">
      <div className="space-y-1">
        <h2 className="text-lg font-semibold tracking-tight">{title}</h2>
        <p className="text-muted-foreground text-sm">{description}</p>
      </div>
      <Card>
        <CardContent className="flex flex-wrap items-center gap-3 p-5">
          {children}
        </CardContent>
      </Card>
    </section>
  )
}

export function DesignSystemShowcase() {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true)

  return (
    <main className="bg-background text-foreground min-h-screen">
      <div className="mx-auto max-w-5xl space-y-10 px-5 py-10 sm:px-8">
        <header className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-3">
            <Badge variant="default">Developer preview</Badge>
            <div className="flex items-center gap-2">
              <Sparkles className="text-primary size-6" />
              <h1 className="text-3xl font-bold tracking-tight">
                ConnectHub design system
              </h1>
            </div>
            <p className="text-muted-foreground max-w-2xl text-sm">
              A development-only showcase of shared UI components, interaction
              patterns, and theme variants.
            </p>
          </div>
          <ThemeToggle />
        </header>

        <div className="grid gap-4 sm:grid-cols-3">
          <Card>
            <CardHeader>
              <CardDescription>Component foundation</CardDescription>
              <CardTitle>Reusable UI</CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground text-sm">
              Consistent controls and feedback patterns.
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardDescription>Appearance</CardDescription>
              <CardTitle>Three themes</CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground text-sm">
              Light, dark, and system preference.
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardDescription>Accessibility</CardDescription>
              <CardTitle>Keyboard friendly</CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground text-sm">
              Radix-powered interactive primitives.
            </CardContent>
          </Card>
        </div>

        <Section
          title="Buttons"
          description="Available button variants and sizes."
        >
          <Button>Primary action</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="destructive">Destructive</Button>
          <Button variant="link">Text link</Button>
          <Button size="sm">Small</Button>
          <Button size="lg">Large</Button>
          <Button size="icon" aria-label="Confirm">
            <Check />
          </Button>
        </Section>

        <Section
          title="Form controls"
          description="Inputs, selection, and preference controls."
        >
          <div className="grid w-full gap-5 sm:grid-cols-2">
            <label className="space-y-2 text-sm font-medium">
              Display name
              <Input placeholder="Enter a display name" />
            </label>
            <label className="space-y-2 text-sm font-medium sm:col-span-2">
              Bio
              <Textarea placeholder="Write a short introduction..." rows={3} />
            </label>
            <label className="space-y-2 text-sm font-medium">
              Interest
              <Select defaultValue="technology">
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Choose an interest" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="technology">Technology</SelectItem>
                  <SelectItem value="design">Design</SelectItem>
                  <SelectItem value="reading">Reading</SelectItem>
                  <SelectItem value="travel">Travel</SelectItem>
                </SelectContent>
              </Select>
            </label>
            <div className="flex items-center justify-between rounded-lg border p-4 sm:col-span-2">
              <div>
                <p className="text-sm font-medium">Push notifications</p>
                <p className="text-muted-foreground text-xs">
                  Toggle a sample preference.
                </p>
              </div>
              <Switch
                checked={notificationsEnabled}
                onCheckedChange={setNotificationsEnabled}
                aria-label="Enable push notifications"
              />
            </div>
            <p className="text-muted-foreground text-xs sm:col-span-2">
              Notifications are {notificationsEnabled ? "enabled" : "disabled"}.
            </p>
          </div>
        </Section>

        <Section
          title="Badges and avatars"
          description="Compact status labels and fictional profile identities."
        >
          <Badge>Default</Badge>
          <Badge variant="secondary">Secondary</Badge>
          <Badge variant="success">Active</Badge>
          <Badge variant="warning">Pending</Badge>
          <Badge variant="danger">Needs attention</Badge>
          <Badge variant="outline">Outline</Badge>
          <div className="flex w-full flex-wrap items-center gap-4 pt-2">
            <Avatar name="Maya Chen" size="sm" />
            <Avatar name="Alex Morgan" size="md" />
            <Avatar name="Sam Rivera" size="lg" />
            <Avatar name="Jordan Lee" size="xl" />
            <span className="text-muted-foreground text-sm">
              Fictional profile placeholders
            </span>
          </div>
        </Section>

        <Section
          title="Dropdown menu and tooltip"
          description="Accessible contextual actions and helper text."
        >
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">Open menu</Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              <DropdownMenuLabel>Sample actions</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>View profile</DropdownMenuItem>
              <DropdownMenuItem>Edit preferences</DropdownMenuItem>
              <DropdownMenuItem>Copy profile link</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="secondary">Hover or focus me</Button>
            </TooltipTrigger>
            <TooltipContent>Helpful contextual information</TooltipContent>
          </Tooltip>
        </Section>

        <Section
          title="Dialog"
          description="A modal interaction with an accessible title and description."
        >
          <Dialog>
            <DialogTrigger asChild>
              <Button>Open dialog</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Welcome to ConnectHub</DialogTitle>
                <DialogDescription>
                  This is a sample dialog. It can be dismissed with Escape or
                  the close control.
                </DialogDescription>
              </DialogHeader>
              <DialogFooter showCloseButton>
                <Button
                  onClick={() => toast.success("Dialog action confirmed")}
                >
                  Confirm
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </Section>

        <Section
          title="Tabs"
          description="Switch between related content panels."
        >
          <Tabs defaultValue="overview" className="w-full">
            <TabsList>
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="activity">Activity</TabsTrigger>
              <TabsTrigger value="about">About</TabsTrigger>
            </TabsList>
            <TabsContent value="overview" className="rounded-lg border p-4">
              <p className="font-medium">Overview</p>
              <p className="text-muted-foreground mt-1 text-sm">
                A summary of the selected profile or community.
              </p>
            </TabsContent>
            <TabsContent value="activity" className="rounded-lg border p-4">
              <p className="font-medium">Recent activity</p>
              <p className="text-muted-foreground mt-1 text-sm">
                Sample activity content appears here.
              </p>
            </TabsContent>
            <TabsContent value="about" className="rounded-lg border p-4">
              <p className="font-medium">About</p>
              <p className="text-muted-foreground mt-1 text-sm">
                Additional information appears here.
              </p>
            </TabsContent>
          </Tabs>
        </Section>

        <Section title="Accordion" description="Expandable content sections.">
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger>What is ConnectHub?</AccordionTrigger>
              <AccordionContent>
                ConnectHub is a social platform concept for discovering people
                and communities around shared interests.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger>Are these real user profiles?</AccordionTrigger>
              <AccordionContent>
                No. All identities shown in this development showcase are
                fictional.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </Section>

        <Section
          title="Toast notifications"
          description="Temporary feedback for user actions."
        >
          <Button
            onClick={() => toast.success("Your changes have been saved.")}
          >
            Success toast
          </Button>
          <Button
            variant="outline"
            onClick={() => toast.info("Here is some information.")}
          >
            Info toast
          </Button>
          <Button
            variant="secondary"
            onClick={() => toast.warning("Please review this action.")}
          >
            Warning toast
          </Button>
          <Button
            variant="destructive"
            onClick={() => toast.error("Something went wrong.")}
          >
            Error toast
          </Button>
        </Section>

        <footer className="text-muted-foreground flex items-center gap-2 border-t pt-6 text-xs">
          <Code2 className="size-4" />
          ConnectHub · Week 2 · Component foundations
        </footer>
      </div>
    </main>
  )
}
