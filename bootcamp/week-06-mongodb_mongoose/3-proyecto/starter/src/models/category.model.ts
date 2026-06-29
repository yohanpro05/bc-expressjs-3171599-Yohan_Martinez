import { Schema, model } from 'mongoose';

interface ICategory {
  name: string;
  description?: string;
}

const categorySchema = new Schema<ICategory>(
  {
    name: {
      type: String,
      required: [true, 'El nombre es requerido'],
      trim: true,
      maxlength: 80,
      unique: true,
    },
    description: {
      type: String,
      maxlength: 300,
      trim: true,
    },
  },
  { timestamps: true },
);

export const Category = model<ICategory>('Category', categorySchema);
