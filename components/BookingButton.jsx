import { Arrow } from "@/components/ArrowLink";
import SmartLink from "@/components/SmartLink";

export default function BookingButton({ text = "Book your appointment", className = "", onClick }) {
  return (
    <SmartLink href="/booking" onClick={onClick} className={`btn btn-solid ${className}`}>
      {text}
      <Arrow />
    </SmartLink>
  );
}
