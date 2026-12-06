import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="container page"><div className="page-heading mount">
      <h1>صفحه پیدا نشد</h1>
      <Link href="/" className="button button-primary">بازگشت به خانه <ArrowLeft size={18} /></Link>
    </div></div>
  );
}
