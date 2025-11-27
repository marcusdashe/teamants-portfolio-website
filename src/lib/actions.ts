'use server';

import { z } from 'zod';
import { revalidatePath } from 'next/cache';

const contactSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email." }),
  subject: z.string().min(5, { message: "Subject must be at least 5 characters." }),
  message: z.string().min(10, { message: "Message must be at least 10 characters." }),
});

export type State = {
  errors?: {
    name?: string[];
    email?: string[];
    subject?: string[];
    message?: string[];
  };
  message?: string | null;
  success?: boolean;
};

export async function submitContactForm(prevState: State, formData: FormData): Promise<State> {
  const validatedFields = contactSchema.safeParse({
    name: formData.get('name'),
    email: formData.get('email'),
    subject: formData.get('subject'),
    message: formData.get('message'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Failed to send message. Please check the fields and try again.',
      success: false,
    };
  }
  
  // Here you would typically send an email or save to a database.
  // For this example, we'll just log it and simulate a delay.
  console.log('Contact form submitted:');
  console.log(validatedFields.data);
  await new Promise(resolve => setTimeout(resolve, 1000));


  revalidatePath('/'); // Not strictly necessary here, but good practice.
  return {
    message: 'Your message has been sent successfully! We will get back to you shortly.',
    success: true,
  };
}
