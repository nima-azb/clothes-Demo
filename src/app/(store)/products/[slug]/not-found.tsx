import Link from "next/link";
import { PackageSearch } from "lucide-react";
import { Button, EmptyState } from "@/design-system";

export default function ProductNotFound() {
  return (
    <main className="mx-auto max-w-3xl px-4 sm:px-6 py-16 sm:py-24">
      <EmptyState
        icon={<PackageSearch className="h-6 w-6" />}
        title="محصول مورد نظر پیدا نشد"
        description="ممکن است این محصول ناموجود شده باشد یا نشانی آن تغییر کرده باشد. می‌توانید سایر محصولات منتخب فصل را در فروشگاه مشاهده کنید."
        action={
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link href="/shop">
              <Button variant="primary">مشاهده فروشگاه</Button>
            </Link>
            <Link href="/">
              <Button variant="outline">بازگشت به صفحه اصلی</Button>
            </Link>
          </div>
        }
      />
    </main>
  );
}
