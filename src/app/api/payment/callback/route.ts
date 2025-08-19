import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function POST(request: NextRequest) {
  try {
    const { purchaseId, status, transactionId } = await request.json()

    if (!purchaseId || !status) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Update purchase status
    const purchase = await prisma.purchase.update({
      where: { id: purchaseId },
      data: {
        status: status === 'success' ? 'COMPLETED' : 'FAILED'
      }
    })

    return NextResponse.json({ success: true, purchase })
  } catch (error) {
    console.error('Error processing payment callback:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// For demo purposes, also handle GET requests to simulate payment completion
export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const purchaseId = searchParams.get('purchaseId')
  const status = searchParams.get('status')

  if (!purchaseId || !status) {
    return NextResponse.redirect(new URL('/dashboard?error=invalid_callback', request.url))
  }

  try {
    await prisma.purchase.update({
      where: { id: purchaseId },
      data: {
        status: status === 'success' ? 'COMPLETED' : 'FAILED'
      }
    })

    const redirectUrl = status === 'success' 
      ? '/dashboard?success=payment_completed'
      : '/dashboard?error=payment_failed'

    return NextResponse.redirect(new URL(redirectUrl, request.url))
  } catch (error) {
    console.error('Error processing payment callback:', error)
    return NextResponse.redirect(new URL('/dashboard?error=callback_error', request.url))
  }
}