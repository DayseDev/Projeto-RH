import { IsNotEmpty } from "class-validator";
import { Column, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";


@Entity({ name: "tb_rhsolution" })
export class Funcionario {

    @PrimaryGeneratedColumn()
    id: number;

    @IsNotEmpty()
    @Column({ length: 100, nullable: false })
    nome: string;

    @IsNotEmpty()
    @Column({ length: 100, nullable: false })
    email: string;

     @IsNotEmpty()
    @Column({ length: 100, nullable: false })
    cargo: string;

    @UpdateDateColumn()
    admissao: Date;

}