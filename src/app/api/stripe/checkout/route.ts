import { NextRequest, NextResponse } from "next/server";

export const STRIPE_CONFIG = {
  accountId: process.env.STRIPE_ACCOUNT_ID || "acct_1UaVZdApG3Ij5jr4",
  accountName: "Good Corp. sandbox (Test Mode)",
  productId: process.env.STRIPE_PRODUCT_ID || "prod_ViDBJoOrNQALi2",
  priceMonthlyId:
    process.env.STRIPE_PRICE_MONTHLY_ID || "price_1UgmlAApG3Ij5jr4D4EIRxe5",
  priceAnnualId:
    process.env.STRIPE_PRICE_ANNUAL_ID || "price_1UgmlBApG3Ij5jr4n9dtnJte",
  paymentLinkMonthly:
    process.env.NEXT_PUBLIC_STRIPE_PAYMENT_LINK_MONTHLY ||
    "https://buy.stripe.com/test_eVq28q2Epf455RW0hp2go00",
  paymentLinkAnnual:
    process.env.NEXT_PUBLIC_STRIPE_PAYMENT_LINK_ANNUAL ||
    "https://buy.stripe.com/test_aFa8wObaVbRTeose8f2go01",
};

export async function GET() {
  return NextResponse.json({
    stripe: STRIPE_CONFIG,
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const billingCycle = body?.billingCycle === "annual" ? "annual" : "monthly";
    const customerEmail = (body?.email || "").trim();

    const baseUrl =
      billingCycle === "annual"
        ? STRIPE_CONFIG.paymentLinkAnnual
        : STRIPE_CONFIG.paymentLinkMonthly;

    const urlObj = new URL(baseUrl);
    if (customerEmail) {
      urlObj.searchParams.set("prefilled_email", customerEmail);
    }
    urlObj.searchParams.set("client_reference_id", "default-user");

    return NextResponse.json({
      url: urlObj.toString(),
      billingCycle,
      stripeAccount: STRIPE_CONFIG.accountId,
      productId: STRIPE_CONFIG.productId,
      priceId:
        billingCycle === "annual"
          ? STRIPE_CONFIG.priceAnnualId
          : STRIPE_CONFIG.priceMonthlyId,
    });
  } catch (error: unknown) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Stripe checkout error" },
      { status: 500 }
    );
  }
}
