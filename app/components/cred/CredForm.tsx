"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import {  z } from "zod";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { Calendar as CalendarIcon } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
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
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Input } from "@/components/ui/input";

const HolderFormSchema = z.object({
  id: z.string(),
  credName: z.string().min(2, {
    message: "Credential Name must be at least 2 characters.",
  }),
  credType: z.string().min(2, {
    message: "Credential Type must be at least 2 characters.",
  }),
  credEarnedDate: z.date({
    message: "Invalid Earn Date",
  }),
  vcIssueDate: z.date({
    message: "Invalid Issue Date",
  }),
  vcExpiryDate: z.date({
    message: "Invalid Expiry Date",
  }),
  holderId:z.string().min(1, {
    message: "Holder ID must be at least 1 character.",
  }),
  issuerId:z.string().min(1, {
    message: "Issuer ID must be at least 1 character.",
  })
});

function CredForm() {
    
  const form = useForm<z.infer<typeof HolderFormSchema>>({
    resolver: zodResolver(HolderFormSchema),
    defaultValues: {
      id: "",
      credName: "",
      credType: "",
      credEarnedDate: new Date(),
      vcIssueDate: new Date(),
      vcExpiryDate: new Date(),
      holderId: "",
      issuerId: "",
    },
  });
  const onSubmit = async (data: z.infer<typeof HolderFormSchema>) => {
    toast("You submitted the following values", {
      description: (
        <pre className='mt-2 w-[320px] rounded-md bg-neutral-950 p-4'>
          <code className='text-white'>{JSON.stringify(data, null, 2)}</code>
        </pre>
      ),
    });

    try {
      // Make your API call here, e.g., using fetch or Axios
      const response = await fetch("http://localhost:9181/cred", {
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
      toast("Successfully Generated Credential:", result);
      
      // Handle success, e.g., show a success message or redirect
    } catch (error) {
      toast("Error submitting form:", { description: error + "" });
      // Handle error, e.g., display an error message
    }
  };
  return (
   
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className='w-2/3 space-y-6'
        >
          <FormField
            control={form.control}
            name='holderId'
            render={({ field }) => (
              <FormItem>
                <FormLabel>Identity Holder</FormLabel>
                <FormControl>
                  <Input placeholder='@Identity Holder' {...field} />
                </FormControl>
                <FormDescription>Identity Holder Id.</FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name='credName'
            render={({ field }) => (
              <FormItem>
                <FormLabel>Credential Name</FormLabel>
                <FormControl>
                  <Input placeholder='@Credential Name' {...field} />
                </FormControl>
                <FormDescription>Credential Name.</FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name='credType'
            render={({ field }) => (
              <FormItem>
                <FormLabel>Credential Type</FormLabel>
                <FormControl>
                  <Input placeholder='@Credential Type' {...field} />
                </FormControl>

                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name='issuerId'
            render={({ field }) => (
              <FormItem>
                <FormLabel>Issuer Id</FormLabel>
                <FormControl>
                  <Input placeholder='@Issuer Id' {...field} />
                </FormControl>
                <FormDescription>Identity Issuer</FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name='credEarnedDate'
            render={({ field }) => (
              <FormItem className='flex flex-col'>
                <FormLabel>Credential Earned Date</FormLabel>
                <Popover>
                  <PopoverTrigger asChild>
                    <FormControl>
                      <Button
                        variant={"outline"}
                        className={cn(
                          "w-[240px] pl-3 text-left font-normal",
                          !field.value && "text-muted-foreground"
                        )}
                      >
                        {field.value ? (
                          format(field.value, "PPP")
                        ) : (
                          <span>Pick a date</span>
                        )}
                        <CalendarIcon className='ml-auto h-4 w-4 opacity-50' />
                      </Button>
                    </FormControl>
                  </PopoverTrigger>
                  <PopoverContent className='w-auto p-0' align='start'>
                    <Calendar
                      mode='single'
                      selected={field.value}
                      onSelect={field.onChange}
                      disabled={(date) =>
                        date > new Date() || date < new Date("1900-01-01")
                      }
                      captionLayout='dropdown'
                    />
                  </PopoverContent>
                </Popover>
                <FormDescription>Award Date of the Credential.</FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name='vcIssueDate'
            render={({ field }) => (
              <FormItem className='flex flex-col'>
                <FormLabel>Verification Date</FormLabel>
                <Popover>
                  <PopoverTrigger asChild>
                    <FormControl>
                      <Button
                        variant={"outline"}
                        className={cn(
                          "w-[240px] pl-3 text-left font-normal",
                          !field.value && "text-muted-foreground"
                        )}
                      >
                        {field.value ? (
                          format(field.value, "PPP")
                        ) : (
                          <span>Pick a date</span>
                        )}
                        <CalendarIcon className='ml-auto h-4 w-4 opacity-50' />
                      </Button>
                    </FormControl>
                  </PopoverTrigger>
                  <PopoverContent className='w-auto p-0' align='start'>
                    <Calendar
                      mode='single'
                      selected={field.value}
                      onSelect={field.onChange}
                      disabled={(date) =>
                        date > new Date() || date < new Date("1900-01-01")
                      }
                      captionLayout='dropdown'
                    />
                  </PopoverContent>
                </Popover>
                <FormDescription>
                  Verification Date of the Credential.
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name='vcExpiryDate'
            render={({ field }) => (
              <FormItem className='flex flex-col'>
                <FormLabel>Verification Expiry Date</FormLabel>
                <Popover>
                  <PopoverTrigger asChild>
                    <FormControl>
                      <Button
                        variant={"outline"}
                        className={cn(
                          "w-[240px] pl-3 text-left font-normal",
                          !field.value && "text-muted-foreground"
                        )}
                      >
                        {field.value ? (
                          format(field.value, "PPP")
                        ) : (
                          <span>Pick a date</span>
                        )}
                        <CalendarIcon className='ml-auto h-4 w-4 opacity-50' />
                      </Button>
                    </FormControl>
                  </PopoverTrigger>
                  <PopoverContent className='w-auto p-0' align='start'>
                    <Calendar
                      mode='single'
                      selected={field.value}
                      onSelect={field.onChange}
                      disabled={(date) =>
                        date > new Date() || date < new Date("1900-01-01")
                      }
                      captionLayout='dropdown'
                    />
                  </PopoverContent>
                </Popover>
                <FormDescription>
                  Expiry Date of the Credential.
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button type='submit'>Submit</Button>
        </form>
      </Form>
    
  );
}

export default CredForm;
