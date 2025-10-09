'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import AppLayout from "@/components/dashboard-layout";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from '@/hooks/use-toast';
import { Separator } from '@/components/ui/separator';

const profileSchema = z.object({
  name: z.string().min(1, "Name is required."),
  email: z.string().email("Invalid email address."),
  role: z.enum(['Admin', 'Investigator']),
});

const networkSchema = z.object({
  network: z.enum(['mainnet', 'testnet']),
});

type ProfileFormValues = z.infer<typeof profileSchema>;
type NetworkFormValues = z.infer<typeof networkSchema>;

export default function SettingsPage() {
  const { toast } = useToast();

  const profileForm = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: "Current User",
      email: "user@chainsentry.com",
      role: "Investigator",
    },
  });

  const networkForm = useForm<NetworkFormValues>({
    resolver: zodResolver(networkSchema),
    defaultValues: {
      network: "testnet",
    },
  });

  function onProfileSubmit(data: ProfileFormValues) {
    toast({ title: "Profile Updated", description: "Your profile details have been saved." });
  }

  function onNetworkSubmit(data: NetworkFormValues) {
    toast({ title: "Network Switched", description: `You are now connected to the ${data.network === 'mainnet' ? 'Mainnet' : 'Testnet'}.` });
  }

  return (
    <AppLayout>
      <PageHeader
        title="Settings"
        description="Manage your profile, and application settings."
      />
      <div className="space-y-8">
        <Card>
          <CardHeader>
            <CardTitle>Profile</CardTitle>
            <CardDescription>Manage your account details and role.</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...profileForm}>
              <form onSubmit={profileForm.handleSubmit(onProfileSubmit)} className="space-y-4">
                <FormField
                  control={profileForm.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Full Name</FormLabel>
                      <FormControl><Input {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={profileForm.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email Address</FormLabel>
                      <FormControl><Input type="email" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={profileForm.control}
                  name="role"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Role</FormLabel>
                      <FormControl>
                        <Input {...field} readOnly className="bg-muted" />
                      </FormControl>
                      <FormDescription>Your role is managed by an administrator.</FormDescription>
                    </FormItem>
                  )}
                />
                <Button type="submit">Save Changes</Button>
              </form>
            </Form>
          </CardContent>
        </Card>

        <Separator />

        <Card>
          <CardHeader>
            <CardTitle>Blockchain Network</CardTitle>
            <CardDescription>Switch between available blockchain networks.</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...networkForm}>
              <form onSubmit={networkForm.handleSubmit(onNetworkSubmit)} className="space-y-4">
                <FormField
                  control={networkForm.control}
                  name="network"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Network</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a network" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="mainnet">Ethereum Mainnet</SelectItem>
                          <SelectItem value="testnet">Goerli Testnet</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormDescription>
                        This will change the blockchain your evidence is registered to.
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit">Switch Network</Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
