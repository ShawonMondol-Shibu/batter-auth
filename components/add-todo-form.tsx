"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { addTodo } from "@/server/todos";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

const todoSchema = z.object({
  title: z
    .string()
    .min(1, "Todo title is required")
    .min(3, "Todo title must be at least 3 characters")
    .max(100, "Todo title must be less than 100 characters"),
});

type TodoFormData = z.infer<typeof todoSchema>;



export function AddTodoForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter()
const {data:session}=authClient.useSession()
  const form = useForm<TodoFormData>({
    resolver: zodResolver(todoSchema),
    defaultValues: {
      title: "",
    },
  });



  const onSubmit = async (data: TodoFormData) => {
    try {
      if(!session?.user.id){
      console.log("apke lode lag gaye hai")
      return;
    } 
     const result = await addTodo({
      ...data,
      userId:session?.user.id
     })
      router.refresh()
     return result
    } catch (error) {
      throw error;
    }
    
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Add Todo</FormLabel>
              <div className="flex gap-2">
                <FormControl className="flex-1">
                  <Input
                    placeholder="Enter a new todo..."
                    {...field}
                    disabled={isSubmitting}
                  />
                </FormControl>
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting ? "Adding..." : "Add"}
                </Button>
              </div>
              <FormMessage />
            </FormItem>
          )}
        />
      </form>
    </Form>
  );
}
