import { Inject, Injectable } from '@nestjs/common';
import { and, count, eq } from 'drizzle-orm';
import { DATABASE, type Database } from '../../infrastructure/database/token';
import { insertedRow } from '../../infrastructure/database/rows';
import { insertUnlessFull } from '../user/insert-unless-full';
import { toRecipe, toStoredIngredients } from './mapper';
import { customRecipe } from './schema';
import { CustomRecipeDraft, CustomRecipeRecord } from './type';

@Injectable()
export class CustomRecipeRepository {
  constructor(@Inject(DATABASE) private readonly database: Database) {}

  // Nothing comes back when the book is already full.
  async addUnlessFull(
    userId: string,
    recipe: CustomRecipeDraft,
    maxItems: number,
  ): Promise<CustomRecipeRecord | undefined> {
    const records = await insertUnlessFull(this.database, {
      ownerId: userId,
      maxItems,
      countOwned: (transaction) =>
        transaction
          .select({ total: count() })
          .from(customRecipe)
          .where(eq(customRecipe.userId, userId)),
      insert: (transaction) =>
        transaction
          .insert(customRecipe)
          .values({ userId, ...recipe, ingredients: toStoredIngredients(recipe.ingredients) })
          .returning(),
    });

    return records === undefined ? undefined : toRecipe(insertedRow(records));
  }

  // The owner is part of the condition, not checked afterwards: an id guessed
  // from somewhere else must not match a row belonging to anybody but the
  // caller, and the surest way to guarantee that is to never select it.
  async update(
    userId: string,
    id: string,
    recipe: CustomRecipeDraft,
  ): Promise<CustomRecipeRecord | undefined> {
    const [record] = await this.database
      .update(customRecipe)
      .set({ ...recipe, ingredients: toStoredIngredients(recipe.ingredients) })
      .where(and(eq(customRecipe.userId, userId), eq(customRecipe.id, id)))
      .returning();

    return record === undefined ? undefined : toRecipe(record);
  }

  async remove(userId: string, id: string): Promise<boolean> {
    const removed = await this.database
      .delete(customRecipe)
      .where(and(eq(customRecipe.userId, userId), eq(customRecipe.id, id)))
      .returning({ id: customRecipe.id });

    return removed.length > 0;
  }

  // Ordered by when they were added, tie-broken on the identifier: without it
  // an edited row comes back in a different place and the book appears to
  // shuffle itself every time somebody corrects a recipe.
  async findByOwner(userId: string): Promise<CustomRecipeRecord[]> {
    const records = await this.database
      .select()
      .from(customRecipe)
      .where(eq(customRecipe.userId, userId))
      .orderBy(customRecipe.createdAt, customRecipe.id);

    return records.map((record): CustomRecipeRecord => toRecipe(record));
  }
}
