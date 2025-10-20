import { NextRequest, NextResponse } from 'next/server'

const stripeSecret = process.env.STRIPE_SECRET_KEY
const priceSoap = process.env.STRIPE_PRICE_SOAP
const priceSponge = process.env.STRIPE_PRICE_SPONGE

export async function POST(req: NextRequest) {
  if (!stripeSecret || !priceSoap || !process.env.NEXT_PUBLIC_URL) {
    return NextResponse.json({ error: 'Stripe ikke konfigurert' }, { status: 500 })
  }

  const body = await req.json()
  const qtySoap = Math.max(1, Number(body?.items?.soap ?? 1))
  const qtySponge = Math.max(0, Number(body?.items?.sponge ?? 0))

  // Lazy import to avoid bundling in edge if not needed
  const Stripe = (await import('stripe')).default
  const stripe = new Stripe(stripeSecret)

  const line_items: any[] = [
    { price: priceSoap, quantity: qtySoap },
  ]
  if (priceSponge && qtySponge > 0) line_items.push({ price: priceSponge, quantity: qtySponge })

  const params: any = {
    mode: 'payment',
    line_items,
    success_url: `${process.env.NEXT_PUBLIC_URL}/?success=true`,
    cancel_url: `${process.env.NEXT_PUBLIC_URL}/?canceled=true`,
    allow_promotion_codes: true,
    currency: 'nok',
  }
  // Wallets (Apple Pay/Google Pay) are available under 'card' when enabled in Stripe dashboard.
  // Vipps can be enabled with the env flag if your account supports it.
  if (process.env.STRIPE_ENABLE_VIPPS === 'true') {
    params.payment_method_types = ['card', 'vipps']
  } else {
    params.payment_method_types = ['card']
  }

  const session = await stripe.checkout.sessions.create(params)

  return NextResponse.json({ url: session.url })
}
