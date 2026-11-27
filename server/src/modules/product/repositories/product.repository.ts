import { Prisma, type Product } from "@prisma/client";
// import {prisma,Prisma} from "../../../config/database.js";
import prisma from "../../../config/database.js";

export const findAll = (): Promise<Product[]> =>
  prisma.product.findMany({ orderBy: { id: "desc" } });

export const findById = (id: number): Promise<Product | null> =>
  prisma.product.findUnique({ where: { id } });

export const create = (data: Prisma.ProductCreateInput): Promise<Product> =>
  prisma.product.create({ data });

export const update = (
  id: number,
  data: Prisma.ProductUpdateInput,
): Promise<Product> => prisma.product.update({ where: { id }, data });

export const remove = (id: number): Promise<number> =>
  prisma.product.deleteMany({ where: { id } }).then((result) => result.count);
