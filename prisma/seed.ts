import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  // Create admin user
  const hashedPassword = await bcrypt.hash('admin123', 12)
  
  await prisma.user.upsert({
    where: { email: 'admin@mitracendekia.com' },
    update: {},
    create: {
      name: 'Admin',
      email: 'admin@mitracendekia.com',
      password: hashedPassword,
      role: 'ADMIN'
    }
  })

  console.log('Admin user created: admin@mitracendekia.com / admin123')
  // Create sample content
  const contents = [
    {
      title: 'Mastering React Hooks',
      description: 'Pelajari React Hooks dari dasar hingga advanced dengan contoh praktis dan real-world projects.',
      type: 'VIDEO' as const,
      price: 299000,
      thumbnail: '/thumbnails/react-hooks.jpg',
      videoUrl: 'https://example.com/video/react-hooks',
      paymentUrl: 'https://payment-provider.com/pay/react-hooks-course',
    },
    {
      title: 'Complete JavaScript Guide',
      description: 'Panduan lengkap JavaScript modern dengan ES6+, async/await, dan best practices.',
      type: 'PDF' as const,
      price: 199000,
      thumbnail: '/thumbnails/javascript-guide.jpg',
      fileUrl: 'https://example.com/files/javascript-guide.pdf',
      paymentUrl: 'https://payment-provider.com/pay/javascript-guide-ebook',
    },
    {
      title: 'Node.js Backend Development',
      description: 'Belajar membangun REST API dengan Node.js, Express, dan MongoDB dari nol.',
      type: 'VIDEO' as const,
      price: 399000,
      thumbnail: '/thumbnails/nodejs-backend.jpg',
      videoUrl: 'https://example.com/video/nodejs-backend',
      paymentUrl: 'https://payment-provider.com/pay/nodejs-backend-course',
    },
    {
      title: 'TypeScript Fundamentals',
      description: 'Dokumen lengkap TypeScript untuk developer JavaScript yang ingin upgrade skill.',
      type: 'DOCUMENT' as const,
      price: 149000,
      thumbnail: '/thumbnails/typescript-fundamentals.jpg',
      fileUrl: 'https://example.com/files/typescript-fundamentals.pdf',
      paymentUrl: 'https://payment-provider.com/pay/typescript-fundamentals',
    },
    {
      title: 'Advanced CSS Techniques',
      description: 'Video tutorial CSS Grid, Flexbox, animations, dan modern CSS techniques.',
      type: 'VIDEO' as const,
      price: 249000,
      thumbnail: '/thumbnails/advanced-css.jpg',
      videoUrl: 'https://example.com/video/advanced-css',
      paymentUrl: 'https://payment-provider.com/pay/advanced-css-course',
    },
    {
      title: 'Database Design Patterns',
      description: 'E-book komprehensif tentang database design patterns dan optimization.',
      type: 'PDF' as const,
      price: 179000,
      thumbnail: '/thumbnails/database-patterns.jpg',
      fileUrl: 'https://example.com/files/database-patterns.pdf',
      paymentUrl: 'https://payment-provider.com/pay/database-patterns-ebook',
    },
    {
      title: 'Docker & DevOps Essentials',
      description: 'Pelajari containerization dengan Docker dan basic DevOps practices.',
      type: 'VIDEO' as const,
      price: 349000,
      thumbnail: '/thumbnails/docker-devops.jpg',
      videoUrl: 'https://example.com/video/docker-devops',
      paymentUrl: 'https://payment-provider.com/pay/docker-devops-course',
    },
    {
      title: 'System Design Interview Guide',
      description: 'Panduan lengkap untuk system design interview di perusahaan tech.',
      type: 'DOCUMENT' as const,
      price: 299000,
      thumbnail: '/thumbnails/system-design.jpg',
      fileUrl: 'https://example.com/files/system-design-guide.pdf',
      paymentUrl: 'https://payment-provider.com/pay/system-design-guide',
    },
  ]

  for (const content of contents) {
    await prisma.content.create({
      data: content,
    })
  }

  console.log('Seed data created successfully!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })