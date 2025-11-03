import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Logo from "@/components/logo"

export default function SignupPage() {
  return (
    <div className="flex items-center justify-center min-h-screen p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-6">
            <Link href="/" className="inline-block" prefetch={false}>
                <Logo className="text-3xl"/>
            </Link>
        </div>
        <Tabs defaultValue="entrepreneur" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="entrepreneur">Entrepreneur</TabsTrigger>
            <TabsTrigger value="investor">Investor</TabsTrigger>
            <TabsTrigger value="freelancer">Freelancer</TabsTrigger>
          </TabsList>
          <TabsContent value="entrepreneur">
            <Card>
              <CardHeader>
                <CardTitle className="font-headline">Entrepreneur Signup</CardTitle>
                <CardDescription>Start your journey by telling us about your vision.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="e-name">Full Name</Label>
                  <Input id="e-name" placeholder="Ada Lovelace" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="e-email">Email</Label>
                  <Input id="e-email" type="email" placeholder="ada@example.com" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="e-password">Password</Label>
                  <Input id="e-password" type="password" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="e-domain">Primary Domain/Industry</Label>
                  <Input id="e-domain" placeholder="e.g., FinTech, HealthTech" />
                </div>
                <Button type="submit" className="w-full" asChild>
                    <Link href="/dashboard">Create Account</Link>
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="investor">
            <Card>
              <CardHeader>
                <CardTitle className="font-headline">Investor Signup</CardTitle>
                <CardDescription>Find the next big thing to invest in.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="i-name">Full Name</Label>
                  <Input id="i-name" placeholder="Warren Buffett" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="i-email">Email</Label>
                  <Input id="i-email" type="email" placeholder="warren@example.com" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="i-password">Password</Label>
                  <Input id="i-password" type="password" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="i-industries">Preferred Industries</Label>
                  <Input id="i-industries" placeholder="e.g., SaaS, AI, E-commerce" />
                </div>
                 <Button type="submit" className="w-full" asChild>
                    <Link href="/dashboard">Create Account</Link>
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="freelancer">
            <Card>
              <CardHeader>
                <CardTitle className="font-headline">Freelancer Signup</CardTitle>
                <CardDescription>Lend your skills to exciting new ventures.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="f-name">Full Name</Label>
                  <Input id="f-name" placeholder="Leonardo da Vinci" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="f-email">Email</Label>
                  <Input id="f-email" type="email" placeholder="leo@example.com" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="f-password">Password</Label>
                  <Input id="f-password" type="password" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="f-skills">Top Skills</Label>
                  <Input id="f-skills" placeholder="e.g., UI/UX Design, React, Python" />
                </div>
                 <Button type="submit" className="w-full" asChild>
                    <Link href="/dashboard">Create Account</Link>
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
        <div className="mt-4 text-center text-sm">
            Already have an account?{" "}
            <Link href="/" className="underline" prefetch={false}>
                Log in
            </Link>
        </div>
      </div>
    </div>
  )
}
