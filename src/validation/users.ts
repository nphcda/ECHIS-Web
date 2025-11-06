import * as z from "zod";

export const enumeratorSchema = z
  .object({
    firstName: z.string().min(1, "First Name is required"),
    lastName: z.string().min(1, "Last Name is required"),
    phone: z.string().length(11, "Phone must be 11 digits"),
    gender: z.enum(["Male", "Female"]),
    userId: z.string().min(1, "User ID is required"),
    teamcode: z.string().min(1, "Team code is required"),
    state: z.string().min(1, "State is required"),
    lga: z.string().min(1, "LGA is required"),
    ward: z.string().min(1, "Ward is required"),
    settlement: z
      .array(z.string().min(1))
      .min(1, "At least one settlement is required"),
    password: z.string().min(1, "Password is required"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });
