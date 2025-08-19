import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const contents = await prisma.content.findMany({
      include: {
        purchases: {
          where: {
            userId: session.user.id,
            status: 'COMPLETED'
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    })

    // Add isPurchased field to each content
    const contentsWithPurchaseStatus = contents.map(content => ({
      ...content,
      isPurchased: content.purchases.length > 0,
      purchases: undefined // Remove purchases array from response
    }))

    return NextResponse.json(contentsWithPurchaseStatus)
  } catch (error) {
    console.error('Error fetching content:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}