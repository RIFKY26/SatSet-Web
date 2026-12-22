import { notFound } from "next/navigation";
import BookingForm from "@/components/booking-form";
export default async function Page({ params }: { params: Promise<{ service: string }> }) {
  const { service } = await params;
  if (service !== "ride" && service !== "send") notFound();
  return <BookingForm service={service}/>;
}

