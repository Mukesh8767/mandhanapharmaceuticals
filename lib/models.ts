import mongoose, { Schema, Document, Model } from 'mongoose';

export enum ProductScope {
  DOMESTIC = 'domestic',
  INTERNATIONAL = 'international',
  BOTH = 'both',
}

export enum ProductStatus {
  DRAFT = 'draft',
  PUBLISHED = 'published',
  ARCHIVED = 'archived',
}

export enum ProductType {
  TABLET = 'tablet',
  CAPSULE = 'capsule',
  INJECTION = 'injection',
  SYRUP = 'syrup',
  CREAM = 'cream',
  SOLUTION = 'solution',
  FOAM = 'foam',
  OINTMENT = 'ointment',
  DROPS = 'drops',
  SACHET = 'sachet',
  OTHER = 'other',
}

// Category Interface & Schema
export interface ICategory {
  _id: string;
  name: string;
  slug: string;
  description?: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const CategorySchema = new Schema<ICategory>(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    description: { type: String },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

// Tag Interface & Schema
export interface ITag {
  _id: string;
  name: string;
  slug: string;
  group?: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const TagSchema = new Schema<ITag>(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    group: { type: String, trim: true },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

// Product Interfaces & Schema
export interface IPackaging {
  size?: string;
  type?: string;
  unitCount?: number;
}

export interface IPricing {
  currency?: string;
  salePrice?: number;
  mrp?: number;
  unitLabel?: string;
}

export interface IInventory {
  isInStock: boolean;
  stockQty: number;
}

export interface IImage {
  url: string;
  publicId?: string;
  alt?: string;
  isPrimary?: boolean;
}

export interface IBrochure {
  url: string;
  publicId?: string;
}

export interface IAdditionalSpec {
  label: string;
  value: string;
}

export interface ISeo {
  title?: string;
  metaDescription?: string;
  keywords?: string[];
}

export interface IProduct {
  _id: string;
  name: string;
  slug: string;
  genericName?: string;
  brandName?: string;
  categories: mongoose.Types.ObjectId[] | ICategory[];
  tags: mongoose.Types.ObjectId[] | ITag[];
  productType: ProductType;
  scope: ProductScope;
  strength?: string;
  dosageForm?: string;
  composition?: string;
  packaging?: IPackaging;
  manufacturer?: string;
  countryOfOrigin?: string;
  treatment?: string;
  description?: string;
  prescriptionRequired: boolean;
  minOrderQuantity?: number;
  pricing?: IPricing;
  inventory?: IInventory;
  images: IImage[];
  brochure?: IBrochure;
  additionalSpecs: IAdditionalSpec[];
  seo?: ISeo;
  status: ProductStatus;
  publishedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const ProductSchema = new Schema<IProduct>(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    genericName: { type: String, trim: true },
    brandName: { type: String, trim: true },
    categories: [{ type: Schema.Types.ObjectId, ref: 'Category', required: true }],
    tags: [{ type: Schema.Types.ObjectId, ref: 'Tag' }],
    productType: { type: String, enum: Object.values(ProductType), required: true },
    scope: { type: String, enum: Object.values(ProductScope), required: true, default: ProductScope.DOMESTIC },
    strength: { type: String },
    dosageForm: { type: String },
    composition: { type: String },
    packaging: {
      size: String,
      type: { type: String },
      unitCount: Number,
    },
    manufacturer: { type: String },
    countryOfOrigin: { type: String },
    treatment: { type: String },
    description: { type: String },
    prescriptionRequired: { type: Boolean, default: false },
    minOrderQuantity: { type: Number, default: 1 },
    pricing: {
      currency: { type: String, default: 'INR' },
      salePrice: Number,
      mrp: Number,
      unitLabel: String,
    },
    inventory: {
      isInStock: { type: Boolean, default: true },
      stockQty: { type: Number, default: 0 },
    },
    images: [
      {
        url: { type: String, required: true },
        publicId: String,
        alt: String,
        isPrimary: { type: Boolean, default: false },
      },
    ],
    brochure: {
      url: String,
      publicId: String,
    },
    additionalSpecs: [
      {
        label: { type: String, required: true },
        value: { type: String, required: true },
      },
    ],
    seo: {
      title: String,
      metaDescription: String,
      keywords: [String],
    },
    status: { type: String, enum: Object.values(ProductStatus), default: ProductStatus.DRAFT },
    publishedAt: Date,
  },
  { timestamps: true }
);

// Define models, check if they exist first (prevent OverwriteModelError in hot-reload)
export const Category = (mongoose.models.Category as Model<ICategory>) || mongoose.model<ICategory>('Category', CategorySchema);
export const Tag = (mongoose.models.Tag as Model<ITag>) || mongoose.model<ITag>('Tag', TagSchema);
export const Product = (mongoose.models.Product as Model<IProduct>) || mongoose.model<IProduct>('Product', ProductSchema);
