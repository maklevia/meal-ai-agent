import { MigrationInterface, QueryRunner } from "typeorm";

export class DropMealHistories1796676337869 implements MigrationInterface {
  name = "DropMealHistories1796676337869";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "meal_histories"`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "meal_histories" ("id" SERIAL NOT NULL, "score" smallint NOT NULL, "name" character varying(255) NOT NULL, "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(), "user_id" integer NOT NULL, CONSTRAINT "CHK_score_range" CHECK ("score" >= 1 AND "score" <= 5), CONSTRAINT "PK_a2e8446ea8adcdfdcf317e478de" PRIMARY KEY ("id"))`,
    );
    await queryRunner.query(
      `ALTER TABLE "meal_histories" ADD CONSTRAINT "FK_fb6b1b3928c46cc5f8cd5a7376f" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE NO ACTION`,
    );
  }
}
