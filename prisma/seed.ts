import { PrismaClient } from '@prisma/client'
import { hashPassword } from '../src/lib/auth/password'

const prisma = new PrismaClient()

async function main() {
  // Verificar se já existe um provider de teste
  let testProvider = await prisma.provider.findFirst({
    where: { email: 'test@example.com' }
  })

  if (!testProvider) {
    // Criar um provider de teste
    const hashedPassword = await hashPassword('123456')
    testProvider = await prisma.provider.create({
      data: {
        name: 'João Silva',
        businessName: 'Barbearia do João',
        publicUrl: 'barbearia-joao',
        email: 'test@example.com',
        password: hashedPassword,
        phone: '(11) 99999-9999',
        address: 'Rua das Flores, 123 - São Paulo, SP',
      }
    })
    console.log('Provider de teste criado:', testProvider)
  }

  // Verificar se já existem serviços para este provider
  const existingServices = await prisma.service.findMany({
    where: { providerId: testProvider.id }
  })

  if (existingServices.length === 0) {
    // Criar serviços de exemplo
    const services = await prisma.service.createMany({
      data: [
        {
          name: 'Corte de Cabelo Masculino',
          description: 'Corte de cabelo tradicional com acabamento personalizado. Inclui lavagem e finalização.',
          durationMinutes: 45,
          price: 35.00,
          isActive: true,
          providerId: testProvider.id,
        },
        {
          name: 'Barba e Bigode',
          description: 'Aparar e modelar barba e bigode com navalha e tesoura profissional.',
          durationMinutes: 30,
          price: 25.00,
          isActive: true,
          providerId: testProvider.id,
        },
        {
          name: 'Corte + Barba',
          description: 'Pacote completo com corte de cabelo e barba. Melhor custo-benefício!',
          durationMinutes: 75,
          price: 55.00,
          isActive: true,
          providerId: testProvider.id,
        },
        {
          name: 'Tratamento Capilar',
          description: 'Tratamento hidratante para cabelos ressecados e danificados. Inclui massagem relaxante.',
          durationMinutes: 60,
          price: 45.00,
          isActive: false,
          providerId: testProvider.id,
        },
        {
          name: 'Corte Infantil',
          description: 'Corte especial para crianças até 12 anos com desconto especial.',
          durationMinutes: 30,
          price: 20.00,
          isActive: true,
          providerId: testProvider.id,
        }
      ]
    })
    console.log('Serviços de exemplo criados:', services)
  } else {
    console.log('Serviços já existem para este provider')
  }

  // Verificar se já existem horários para este provider
  const existingSchedules = await prisma.schedule.findMany({
    where: { providerId: testProvider.id }
  })

  if (existingSchedules.length === 0) {
    // Criar horários de exemplo
    const schedules = await prisma.schedule.createMany({
      data: [
        {
          dayOfWeek: 'Monday',
          startTime: '08:00',
          endTime: '12:00',
          providerId: testProvider.id,
        },
        {
          dayOfWeek: 'Monday',
          startTime: '14:00',
          endTime: '18:00',
          providerId: testProvider.id,
        },
        {
          dayOfWeek: 'Tuesday',
          startTime: '08:00',
          endTime: '12:00',
          providerId: testProvider.id,
        },
        {
          dayOfWeek: 'Tuesday',
          startTime: '14:00',
          endTime: '18:00',
          providerId: testProvider.id,
        },
        {
          dayOfWeek: 'Wednesday',
          startTime: '08:00',
          endTime: '12:00',
          providerId: testProvider.id,
        },
        {
          dayOfWeek: 'Wednesday',
          startTime: '14:00',
          endTime: '18:00',
          providerId: testProvider.id,
        },
        {
          dayOfWeek: 'Thursday',
          startTime: '08:00',
          endTime: '12:00',
          providerId: testProvider.id,
        },
        {
          dayOfWeek: 'Thursday',
          startTime: '14:00',
          endTime: '18:00',
          providerId: testProvider.id,
        },
        {
          dayOfWeek: 'Friday',
          startTime: '08:00',
          endTime: '12:00',
          providerId: testProvider.id,
        },
        {
          dayOfWeek: 'Friday',
          startTime: '14:00',
          endTime: '18:00',
          providerId: testProvider.id,
        },
        {
          dayOfWeek: 'Saturday',
          startTime: '08:00',
          endTime: '16:00',
          providerId: testProvider.id,
        }
      ]
    })
    console.log('Horários de exemplo criados:', schedules)
  } else {
    console.log('Horários já existem para este provider')
  }

  // Verificar se já existem agendamentos para este provider
  const existingAppointments = await prisma.appointment.findMany({
    where: { providerId: testProvider.id }
  })

  if (existingAppointments.length === 0) {
    // Buscar os serviços criados
    const services = await prisma.service.findMany({
      where: { providerId: testProvider.id }
    })

    if (services.length > 0) {
      // Criar alguns agendamentos de exemplo
      const today = new Date()
      const tomorrow = new Date(today)
      tomorrow.setDate(today.getDate() + 1)

      const yesterday = new Date(today)
      yesterday.setDate(today.getDate() - 1)

      const appointments = await prisma.appointment.createMany({
        data: [
          {
            date: today,
            time: '10:00',
            status: 'scheduled',
            clientName: 'Maria Silva',
            clientEmail: 'maria@example.com',
            clientPhone: '(11) 99999-1111',
            notes: 'Cliente prefere corte mais conservador',
            providerId: testProvider.id,
            serviceId: services[0].id,
          },
          {
            date: tomorrow,
            time: '14:30',
            status: 'scheduled',
            clientName: 'Carlos Santos',
            clientEmail: 'carlos@example.com',
            clientPhone: '(11) 99999-2222',
            notes: null,
            providerId: testProvider.id,
            serviceId: services[1] ? services[1].id : services[0].id,
          },
          {
            date: yesterday,
            time: '16:00',
            status: 'completed',
            clientName: 'Ana Costa',
            clientEmail: 'ana@example.com',
            clientPhone: '(11) 99999-3333',
            notes: 'Cliente muito satisfeita com o resultado',
            providerId: testProvider.id,
            serviceId: services[0].id,
          },
          {
            date: yesterday,
            time: '09:30',
            status: 'no_show',
            clientName: 'Pedro Oliveira',
            clientEmail: 'pedro@example.com',
            clientPhone: '(11) 99999-4444',
            notes: null,
            providerId: testProvider.id,
            serviceId: services[1] ? services[1].id : services[0].id,
          },
        ]
      })
      console.log('Agendamentos de exemplo criados:', appointments)
    }
  } else {
    console.log('Agendamentos já existem para este provider')
  }

  console.log('Seed finalizado!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
