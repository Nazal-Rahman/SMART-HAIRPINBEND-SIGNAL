'use server';

import { summarizeHbssProject } from '@/ai/flows/summarize-hbss-project';
import { content } from '@/lib/content';
import { z } from 'zod';

// A simple recursive function to extract all string values from the content object.
function extractStrings(obj: any): string[] {
  if (typeof obj === 'string') {
    return [obj];
  }
  if (Array.isArray(obj)) {
    return obj.flatMap(extractStrings);
  }
  if (typeof obj === 'object' && obj !== null) {
    return Object.values(obj).flatMap(extractStrings);
  }
  return [];
}

export async function getAiSummary(query: string) {
  if (!query) {
    return { success: false, error: 'Query cannot be empty.' };
  }

  try {
    const fullContent = extractStrings(content).join('\n\n');

    const result = await summarizeHbssProject({
      query,
      projectContent: fullContent,
    });

    if (!result || !result.summary) {
      throw new Error('AI response was empty.');
    }

    return { success: true, summary: result.summary };
  } catch (error) {
    console.error('Error getting AI summary:', error);
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred.';
    return { success: false, error: `Failed to get summary from AI: ${errorMessage}` };
  }
}

import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

const emailSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Invalid email address'),
  subject: z.string().min(1, 'Subject is required'),
  message: z.string().min(1, 'Message is required'),
});

export async function sendEmail(data: unknown) {
  const parsedData = emailSchema.safeParse(data);

  if (!parsedData.success) {
    console.error('Invalid form data:', parsedData.error);
    return { success: false, error: 'Invalid form data provided.' };
  }
  
  const { name, email, subject, message } = parsedData.data;
  
  try {
    const { data: resData, error } = await resend.emails.send({
      from: 'HBSS Contact Form <onboarding@resend.dev>',
      to: [process.env.CONTACT_EMAIL || 'naseebrahman.work@gmail.com'],
      replyTo: email,
      subject: `New HBSS Contact: ${subject}`,
      html: `
        <div style="font-family: sans-serif; padding: 20px; color: #333; max-width: 600px; margin: auto; border: 1px solid #eee; border-radius: 10px;">
          <h2 style="color: #000; border-bottom: 1px solid #eee; padding-bottom: 10px;">New Contact Form Submission</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Subject:</strong> ${subject}</p>
          <div style="margin-top: 20px; padding: 15px; background: #f9f9f9; border-radius: 5px; border-left: 4px solid #000;">
            <p style="margin-top: 0;"><strong>Message:</strong></p>
            <p style="white-space: pre-wrap; margin-bottom: 0;">${message}</p>
          </div>
          <p style="font-size: 12px; color: #666; margin-top: 20px; text-align: center;">Sent from HBSS System</p>
        </div>
      `,
    });

    if (error) {
      console.error('Resend error:', error);
      return { success: false, error: error.message };
    }

    console.log('Email sent successfully:', resData?.id);
    return { success: true };
  } catch (err) {
    console.error('Email sending failed:', err);
    return { success: false, error: 'Failed to send email. Please try again later.' };
  }
}
