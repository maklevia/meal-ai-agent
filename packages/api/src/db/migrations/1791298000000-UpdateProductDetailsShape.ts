import { MigrationInterface, QueryRunner } from "typeorm";

/**
 * The `products.details` column stays `jsonb`, so TypeORM cannot detect the
 * shape change `{ volume, quantity }` -> `{ amount, units }` automatically.
 * This is a data migration that rewrites existing rows into the new shape.
 *
 * Mapping (best effort, since the old shape had no `units`):
 *   amount = volume ?? quantity ?? 0
 *   units  = 'unit'
 */
export class UpdateProductDetailsShape1791298000000
  implements MigrationInterface
{
  name = "UpdateProductDetailsShape1791298000000";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      UPDATE "products"
      SET "details" = jsonb_build_object(
        'amount', COALESCE(
          CASE
            WHEN ("details"->>'volume') ~ '^[0-9]+(\\.[0-9]+)?$'
            THEN ("details"->>'volume')::numeric
          END,
          CASE
            WHEN ("details"->>'quantity') ~ '^[0-9]+(\\.[0-9]+)?$'
            THEN ("details"->>'quantity')::numeric
          END,
          0
        ),
        'units', 'unit'
      )
      WHERE "details" ? 'volume' OR "details" ? 'quantity'
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      UPDATE "products"
      SET "details" = jsonb_build_object(
        'volume', ("details"->>'amount')::numeric,
        'quantity', ("details"->>'amount')::numeric
      )
      WHERE "details" ? 'amount'
        AND NOT ("details" ? 'volume' OR "details" ? 'quantity')
    `);
  }
}
