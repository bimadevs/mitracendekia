import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { contentId } = await request.json()

    if (!contentId) {
      return NextResponse.json(
        { error: 'Content ID is required' },
        { status: 400 }
      )
    }

    // Check if content exists
    const content = await prisma.content.findUnique({
      where: { id: contentId }
    })

    if (!content) {
      return NextResponse.json(
        { error: 'Content not found' },
        { status: 404 }
      )
    }

    // Check if user already purchased this content
    const existingPurchase = await prisma.purchase.findUnique({
      where: {
        userId_contentId: {
          userId: session.user.id,
          contentId: contentId
        }
      }
    })

    if (existingPurchase && existingPurchase.status === 'COMPLETED') {
      return NextResponse.json(
        { error: 'Content already purchased' },
        { status: 400 }
      )
    }

    // Create or update purchase record
    const purchase = await prisma.purchase.upsert({
      where: {
        userId_contentId: {
          userId: session.user.id,
          contentId: contentId
        }
      },
      update: {
        status: 'PENDING',
        amount: content.price
      },
      create: {
        userId: session.user.id,
        contentId: contentId,
        amount: content.price,
        status: 'PENDING'
      }
    })

    // In a real application, you would integrate with a payment provider here
    // For demo purposes, we'll create a mock payment URL
    const paymentUrl = `https://payment-provider.com/pay?amount=${content.price}&reference=${purchase.id}&callback=${encodeURIComponent(process.env.NEXTAUTH_URL + '/api/payment/callback')}`

    // Update purchase with payment URL
    await prisma.purchase.update({
      where: { id: purchase.id },
      data: { paymentUrl }
    })

    return NextResponse.json({
      paymentUrl,
      purchaseId: purchase.id,
      amount: content.price
    })
  } catch (error) {
    console.error('Error creating payment:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}