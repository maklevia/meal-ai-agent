import { MigrationInterface, QueryRunner } from "typeorm";

export class AddShoppingList1791297946852 implements MigrationInterface {
    name = 'AddShoppingList1791297946852'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "shopping_list_items" ("id" SERIAL NOT NULL, "name" character varying(64) NOT NULL, "details" jsonb NOT NULL, "is_bought" boolean NOT NULL DEFAULT 'false', "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(), "family_id" integer NOT NULL, CONSTRAINT "PK_043c112c02fdc1c39fbd619fadb" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TYPE "public"."user_preferences_special_diet_enum" RENAME TO "user_preferences_special_diet_enum_old"`);
        await queryRunner.query(`CREATE TYPE "public"."user_preferences_special_diet_enum" AS ENUM('vegan', 'vegetarian', 'pescatarian', 'glutenFree', 'dairyFree', 'none')`);
        await queryRunner.query(`ALTER TABLE "user_preferences" ALTER COLUMN "special_diet" DROP DEFAULT`);
        await queryRunner.query(`ALTER TABLE "user_preferences" ALTER COLUMN "special_diet" TYPE "public"."user_preferences_special_diet_enum" USING "special_diet"::"text"::"public"."user_preferences_special_diet_enum"`);
        await queryRunner.query(`ALTER TABLE "user_preferences" ALTER COLUMN "special_diet" SET DEFAULT 'none'`);
        await queryRunner.query(`DROP TYPE "public"."user_preferences_special_diet_enum_old"`);
        await queryRunner.query(`ALTER TABLE "shopping_list_items" ADD CONSTRAINT "FK_486327953e55baab0d3febf92e4" FOREIGN KEY ("family_id") REFERENCES "families"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "shopping_list_items" DROP CONSTRAINT "FK_486327953e55baab0d3febf92e4"`);
        await queryRunner.query(`CREATE TYPE "public"."user_preferences_special_diet_enum_old" AS ENUM('vegan', 'vegetarian', 'pescatarian', 'halal', 'kosher', 'glutenFree', 'dairyFree', 'none')`);
        await queryRunner.query(`ALTER TABLE "user_preferences" ALTER COLUMN "special_diet" DROP DEFAULT`);
        await queryRunner.query(`ALTER TABLE "user_preferences" ALTER COLUMN "special_diet" TYPE "public"."user_preferences_special_diet_enum_old" USING "special_diet"::"text"::"public"."user_preferences_special_diet_enum_old"`);
        await queryRunner.query(`ALTER TABLE "user_preferences" ALTER COLUMN "special_diet" SET DEFAULT 'none'`);
        await queryRunner.query(`DROP TYPE "public"."user_preferences_special_diet_enum"`);
        await queryRunner.query(`ALTER TYPE "public"."user_preferences_special_diet_enum_old" RENAME TO "user_preferences_special_diet_enum"`);
        await queryRunner.query(`DROP TABLE "shopping_list_items"`);
    }

}
