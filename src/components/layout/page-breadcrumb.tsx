import { Fragment } from "react";
import Link from "next/link";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import type { BreadcrumbEntry } from "@/lib/structured-data";

// The last entry is the current page, so it is not rendered as a link.
export function PageBreadcrumb({ entries }: { entries: BreadcrumbEntry[] }) {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        {entries.map((entry, index) =>
          index === entries.length - 1 ? (
            <BreadcrumbItem key={entry.path}>
              <BreadcrumbPage>{entry.name}</BreadcrumbPage>
            </BreadcrumbItem>
          ) : (
            <Fragment key={entry.path}>
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link href={entry.path}>{entry.name}</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
            </Fragment>
          ),
        )}
      </BreadcrumbList>
    </Breadcrumb>
  );
}
