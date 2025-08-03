"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";

const IssuerFormSchema = z.object({
  issuerId: z.string(),
  name: z.string().min(2, {
    message: "Username must be at least 2 characters.",
  }),
  email: z.email({ message: "Please provide valid Email" }),
  description: z.string().min(1, {
    message: "Username must be at least 1 characters.",
  }),
});

export function IssuerForm() {
  const form = useForm<z.infer<typeof IssuerFormSchema>>({
    resolver: zodResolver(IssuerFormSchema),
    defaultValues: {
      issuerId: "",
      name: "",
      email: "",
      description: "",
    },
  });

  const onSubmit = async(data: z.infer<typeof IssuerFormSchema>)=> {
    toast("You submitted the following values", {
      description: (
        <pre className='mt-2 w-[320px] rounded-md bg-neutral-950 p-4'>
          <code className='text-white'>{JSON.stringify(data, null, 2)}</code>
        </pre>
      ),
    });



    try {
      // Make your API call here, e.g., using fetch or Axios
      const response = await fetch("http://localhost:9181/issuer", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error("Network response was not ok.");
      }

      const result = await response.json();
      toast("Form submitted successfully:", result);
      // Handle success, e.g., show a success message or redirect
    } catch (error) {
      toast("Error submitting form:", {description:(error+"")});
      // Handle error, e.g., display an error message
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className='w-2/3 space-y-6'>
        
        <FormField
          control={form.control}
          name='name'
          render={({ field }) => (
            <FormItem>
              <FormLabel>Issuer Name</FormLabel>
              <FormControl>
                <Input placeholder='@name' {...field} />
              </FormControl>
              <FormDescription>Identity Issuer Name.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name='email'
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input placeholder='@email' {...field} />
              </FormControl>

              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name='description'
          render={({ field }) => (
            <FormItem>
              <FormLabel>Description</FormLabel>
              <FormControl>
                <Input placeholder='@desc' {...field} />
              </FormControl>

              <FormMessage />
            </FormItem>
          )}
        />

        <Button type='submit'>Submit</Button>
      </form>
    </Form>
  );
}
