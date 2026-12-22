import { MigrationInterface, QueryRunner } from "typeorm";

export class InitSchema1797945791910 implements MigrationInterface {
    name = 'InitSchema1797945791910'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "events" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "title" character varying(200) NOT NULL, "description" text NOT NULL, "capacity" integer NOT NULL, "address" character varying(255) NOT NULL, "startedAt" TIMESTAMP WITH TIME ZONE NOT NULL, "ownerId" uuid NOT NULL, "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "participantsId" uuid, CONSTRAINT "PK_40731c7151fe4be3116e45ddf73" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "events_participants" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "eventId" uuid NOT NULL, "userId" uuid NOT NULL, "joinedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "PK_f6ad737a972a2a53c357d968689" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE UNIQUE INDEX "UQ_EVENT_PARTICIPANT_EVENT_USER" ON "events_participants"  ("eventId", "userId") `);
        await queryRunner.query(`CREATE TABLE "users" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "email" character varying(255) NOT NULL, "passwordHash" character varying(255) NOT NULL, "name" character varying(100) NOT NULL, "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "eventsId" uuid, "eventParticipationsId" uuid, CONSTRAINT "UQ_97672ac88f789774dd47f7c8be3" UNIQUE ("email"), CONSTRAINT "PK_a3ffb1c0c8416b9fc6f907b7433" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "events" ADD CONSTRAINT "FK_72bbe49600962f125177d7d6b68" FOREIGN KEY ("ownerId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "events" ADD CONSTRAINT "FK_2ed8ee4a72259d888ffcd4cd519" FOREIGN KEY ("participantsId") REFERENCES "events_participants"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "events_participants" ADD CONSTRAINT "FK_1c9b0a5376f75196d8d3d21b0a4" FOREIGN KEY ("eventId") REFERENCES "events"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "events_participants" ADD CONSTRAINT "FK_b4e2048637be9d0c92e9571601a" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "users" ADD CONSTRAINT "FK_28ec05fcfad55921d605607a29f" FOREIGN KEY ("eventsId") REFERENCES "events"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "users" ADD CONSTRAINT "FK_c1f04937eb8dfca30e35a87a9f6" FOREIGN KEY ("eventParticipationsId") REFERENCES "events_participants"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "users" DROP CONSTRAINT "FK_c1f04937eb8dfca30e35a87a9f6"`);
        await queryRunner.query(`ALTER TABLE "users" DROP CONSTRAINT "FK_28ec05fcfad55921d605607a29f"`);
        await queryRunner.query(`ALTER TABLE "events_participants" DROP CONSTRAINT "FK_b4e2048637be9d0c92e9571601a"`);
        await queryRunner.query(`ALTER TABLE "events_participants" DROP CONSTRAINT "FK_1c9b0a5376f75196d8d3d21b0a4"`);
        await queryRunner.query(`ALTER TABLE "events" DROP CONSTRAINT "FK_2ed8ee4a72259d888ffcd4cd519"`);
        await queryRunner.query(`ALTER TABLE "events" DROP CONSTRAINT "FK_72bbe49600962f125177d7d6b68"`);
        await queryRunner.query(`DROP TABLE "users"`);
        await queryRunner.query(`DROP INDEX "public"."UQ_EVENT_PARTICIPANT_EVENT_USER"`);
        await queryRunner.query(`DROP TABLE "events_participants"`);
        await queryRunner.query(`DROP TABLE "events"`);
    }

}
