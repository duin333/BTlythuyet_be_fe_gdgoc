import { TransactionType } from '../../generated/prisma/enums';

export class CreateCategoryDto {
  name: string;
  type: TransactionType;
  description?: string;
}