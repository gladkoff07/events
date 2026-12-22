import { EventParticipant } from "./event-participant.entity"
import { Event } from "./event.entity"
import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm"

@Entity("users")
export class User {
  @PrimaryGeneratedColumn("uuid")
  id!: string

  @Column({ type: "varchar", length: 255, unique: true })
  email!: string

  @Column({ type: "varchar", length: 255 })
  passwordHash!: string

  @Column({ type: "varchar", length: 100 })
  name!: string

  @ManyToOne(() => Event, (event) => event.owner)
  events!: Event

  @ManyToOne(() => EventParticipant, (participant) => participant.user)
  eventParticipations!: EventParticipant[]

  @CreateDateColumn({ type: "timestamptz" })
  createdAt!: Date

  @UpdateDateColumn({ type: "timestamptz" })
  updatedAt!: Date
}
