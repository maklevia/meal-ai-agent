import { MigrationInterface, QueryRunner } from "typeorm";

export class ShoppingListFix1791305835327 implements MigrationInterface {
    name = 'ShoppingListFix1791305835327'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "shopping_list_items" DROP COLUMN "name"`);
        await queryRunner.query(`ALTER TABLE "shopping_list_items" ADD "name" character varying(255) NOT NULL`);
        await queryRunner.query(`ALTER TABLE "shopping_list_items" ALTER COLUMN "is_bought" SET DEFAULT 'false'`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "shopping_list_items" ALTER COLUMN "is_bought" SET DEFAULT false`);
        await queryRunner.query(`ALTER TABLE "shopping_list_items" DROP COLUMN "name"`);
        await queryRunner.query(`ALTER TABLE "shopping_list_items" ADD "name" character varying(64) NOT NULL`);
    }

}
