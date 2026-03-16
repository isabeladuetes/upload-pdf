import 'dotenv/config';
import pkg from '@prisma/client';
const { PrismaClient } = pkg;
import { PrismaPg } from '@prisma/adapter-pg';
import pg from 'pg';

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
    console.log('🌱 Resetando tabela exemplo...');

    // Remove todos os registros
    // await prisma.exemplo.deleteMany();

    console.log('📦 Inserindo novos registros...');

    await prisma.aluno.createMany({
        data: [
            {
                nome: 'Lucas Almeida',
                escola: 'Escola Municipal Monteiro Lobato',
                turma: '5º A',
                foto: 'https://randomuser.me/api/portraits/boys/1.jpg',
            },
            {
                nome: 'Mariana Souza',
                escola: 'Colégio São José',
                turma: '6º B',
                foto: 'https://randomuser.me/api/portraits/girls/2.jpg',
            },
            {
                nome: 'Pedro Henrique Santos',
                escola: 'Escola Estadual Rui Barbosa',
                turma: '7º A',
                foto: 'https://randomuser.me/api/portraits/boys/3.jpg',
            },
            {
                nome: 'Ana Clara Oliveira',
                escola: 'Colégio Adventista Central',
                turma: '5º B',
                foto: 'https://randomuser.me/api/portraits/girls/4.jpg',
            },
            {
                nome: 'Gabriel Costa',
                escola: 'Escola Municipal Machado de Assis',
                turma: '8º A',
                foto: 'https://randomuser.me/api/portraits/boys/5.jpg',
            },
            {
                nome: 'Beatriz Fernandes',
                escola: 'Colégio Dom Bosco',
                turma: '6º A',
                foto: 'https://randomuser.me/api/portraits/girls/6.jpg',
            },
            {
                nome: 'Rafael Pereira',
                escola: 'Escola Estadual Tiradentes',
                turma: '7º C',
                foto: 'https://randomuser.me/api/portraits/boys/7.jpg',
            },
            {
                nome: 'Juliana Martins',
                escola: 'Colégio Objetivo',
                turma: '8º B',
                foto: 'https://randomuser.me/api/portraits/girls/8.jpg',
            },
            {
                nome: 'Thiago Ribeiro',
                escola: 'Escola Municipal Paulo Freire',
                turma: '5º C',
                foto: 'https://randomuser.me/api/portraits/boys/9.jpg',
            },
            {
                nome: 'Larissa Gomes',
                escola: 'Colégio Batista',
                turma: '6º C',
                foto: 'https://randomuser.me/api/portraits/girls/10.jpg',
            },
        ],
    });

    console.log('✅ Seed concluído!');
}

main()
    .catch((e) => {
        console.error('❌ Erro no seed:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
