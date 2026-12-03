import { z } from 'zod';
import { CATEGORIES } from './seedData';

export const bookFormSchema = z
  .object({
    title: z.string().trim().min(2, 'Book title must be at least 2 characters.'),
    author: z.string().trim().min(2, 'Author name is required.'),
    category: z.enum(CATEGORIES, {
      error: 'Please select a valid subject category.',
    }),
    edition: z.string().trim().min(1, 'Edition is required.'),
    isbn: z.string().trim().optional().or(z.literal('')),
    description: z
      .string()
      .trim()
      .min(10, 'Please add a short description (at least 10 characters).'),
    price: z
      .number({ error: 'Enter a valid selling price.' })
      .min(0, 'Selling price must be $0 or higher.')
      .max(1000, 'Selling price cannot exceed $1,000.'),
    originalPrice: z
      .number({ error: 'Enter a valid original price.' })
      .min(0, 'Original price must be $0 or higher.')
      .max(2000, 'Original price cannot exceed $2,000.')
      .optional(),
    condition: z.enum(['Like New', 'Good', 'Fair']),
    imageUrl: z
      .string()
      .trim()
      .refine(
        (val) =>
          val === '' ||
          val.startsWith('http://') ||
          val.startsWith('https://') ||
          val.startsWith('data:image/'),
        'Enter a valid image URL (https://...) or upload a cover image.'
      ),
    sellerName: z.string().trim().min(2, 'Seller name is required.'),
    sellerEmail: z.string().trim().email('Enter a valid campus email address.'),
    college: z.string().trim().min(2, 'College name is required.'),
    location: z.string().trim().min(2, 'Campus meetup location is required.'),
  })
  .refine(
    (data) =>
      data.originalPrice === undefined ||
      data.originalPrice === 0 ||
      data.originalPrice >= data.price,
    {
      message: 'Original price should be greater than or equal to selling price.',
      path: ['originalPrice'],
    }
  );

export const profileFormSchema = z.object({
  name: z.string().trim().min(2, 'Student name must be at least 2 characters.'),
  email: z.string().trim().email('Enter a valid university email address.'),
  role: z.enum(['Admin', 'User']),
  college: z.string().trim().min(2, 'College name is required.'),
  department: z.string().trim().min(2, 'Department is required.'),
  yearOfStudy: z.string().trim().min(2, 'Year of study is required.'),
  bio: z.string().trim().min(10, 'Bio must be at least 10 characters.').max(400),
  avatarUrl: z
    .string()
    .trim()
    .refine(
      (val) =>
        val === '' ||
        val.startsWith('http://') ||
        val.startsWith('https://') ||
        val.startsWith('data:image/'),
      'Provide a valid image URL or leave blank for default avatar.'
    ),
});
