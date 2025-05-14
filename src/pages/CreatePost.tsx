
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { 
  Form, 
  FormControl, 
  FormDescription, 
  FormField, 
  FormItem, 
  FormLabel, 
  FormMessage 
} from "@/components/ui/form";
import { toast } from "@/hooks/use-toast";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

// Categories list from Community.tsx
const categories = [
  { id: 1, name: "Destination Advice", value: "destination-advice" },
  { id: 2, name: "Safety Tips", value: "safety-tips" },
  { id: 3, name: "Solo Travel", value: "solo-travel" },
  { id: 4, name: "Emergency Help", value: "emergency-help" },
  { id: 5, name: "Travel Buddies", value: "travel-buddies" },
  { id: 6, name: "General Discussion", value: "general-discussion" },
];

// Form schema
const formSchema = z.object({
  title: z.string()
    .min(5, { message: "Title must be at least 5 characters long" })
    .max(100, { message: "Title cannot exceed 100 characters" }),
  category: z.string({
    required_error: "Please select a category",
  }),
  content: z.string()
    .min(20, { message: "Post content must be at least 20 characters long" })
    .max(2000, { message: "Post content cannot exceed 2000 characters" }),
});

const CreatePost = () => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Initialize form
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      category: "",
      content: "",
    },
  });

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    setIsSubmitting(true);
    
    // Simulate API call delay
    setTimeout(() => {
      setIsSubmitting(false);
      
      toast({
        title: "Post created",
        description: "Your post has been published successfully!"
      });
      
      navigate("/community");
    }, 1000);
  };
  
  const handleCancel = () => {
    // Check if form is dirty
    if (form.formState.isDirty) {
      // Show confirmation dialog
      const confirmed = window.confirm("Are you sure you want to discard your post?");
      if (!confirmed) return;
    }
    
    navigate("/community");
  };

  return (
    <div className="min-h-screen bg-[#F5F5F8]">
      {/* Header */}
      <div className="bg-white py-4 px-5 flex justify-between items-center shadow-sm sticky top-0 z-10">
        <Button 
          variant="ghost"
          size="icon"
          onClick={handleCancel}
          className="mr-2"
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <h1 className="text-xl font-semibold">Create Post</h1>
        <Button
          variant="ghost"
          size="icon"
          onClick={handleCancel}
        >
          <X className="h-5 w-5" />
        </Button>
      </div>

      {/* Form Content */}
      <div className="container max-w-2xl mx-auto px-4 py-6 pb-24">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Post Title</FormLabel>
                    <FormControl>
                      <Input 
                        placeholder="Enter a descriptive title" 
                        {...field} 
                      />
                    </FormControl>
                    <FormDescription>
                      A clear title helps others find your post
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="category"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Category</FormLabel>
                    <Select 
                      onValueChange={field.onChange} 
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a category" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {categories.map((category) => (
                          <SelectItem 
                            key={category.id} 
                            value={category.value}
                          >
                            {category.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormDescription>
                      Choose the most appropriate category for your post
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="content"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Post Content</FormLabel>
                    <FormControl>
                      <Textarea 
                        placeholder="Share your experience, question, or advice..." 
                        className="min-h-[200px]"
                        {...field} 
                      />
                    </FormControl>
                    <FormDescription>
                      Be detailed and clear to get the best responses
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <div className="flex justify-end space-x-4 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleCancel}
                >
                  Cancel
                </Button>
                <Button 
                  type="submit"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Posting..." : "Post"}
                </Button>
              </div>
            </form>
          </Form>
        </div>
      </div>
    </div>
  );
};

export default CreatePost;
