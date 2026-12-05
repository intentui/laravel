import { ChevronRightIcon } from "@heroicons/react/24/solid"
import { createContext, use } from "react"
import type { BreadcrumbProps, BreadcrumbsProps } from "react-aria-components/Breadcrumbs"
import { Breadcrumb, Breadcrumbs as BreadcrumbsPrimitive } from "react-aria-components/Breadcrumbs"
import type { LinkProps } from "react-aria-components/Link"
import { twMerge as cn, twJoin } from "tailwind-merge"
import { cx } from "@/lib/primitive"
import { Link } from "./link"

type BreadcrumbsContextProps = {
  separator?: "chevron" | "slash" | boolean
}
const BreadcrumbsProvider = createContext<BreadcrumbsContextProps>({
  separator: "chevron",
})
function Breadcrumbs<T extends object>({
  className,
  ...props
}: BreadcrumbsProps<T> & BreadcrumbsContextProps) {
  return (
    <BreadcrumbsProvider value={{ separator: props.separator }}>
      <BreadcrumbsPrimitive {...props} className={cn("flex items-center gap-2", className)} />
    </BreadcrumbsProvider>
  )
}
interface BreadcrumbsItemProps extends BreadcrumbProps, BreadcrumbsContextProps {}
function BreadcrumbsItem({
  separator = true,
  className,
  ...props
}: BreadcrumbsItemProps & Partial<Omit<LinkProps, "className">>) {
  const { separator: contextSeparator } = use(BreadcrumbsProvider)
  separator = contextSeparator ?? separator
  const separatorValue = separator === true ? "chevron" : separator
  return (
    <Breadcrumb
      className={cx("flex items-center gap-2 text-sm", className)}
      data-slot="breadcrumb-item"
      {...props}
    >
      {({ isCurrent }) => (
        <>
          <Link
            className={twJoin(
              "font-normal has-[svg]:inline-flex has-[svg]:items-center has-[svg]:gap-x-2",
              "*:[svg]:size-5 sm:*:[svg]:size-4",
              "*:[svg]:text-muted-foreground hover:*:[svg]:text-foreground",
            )}
            {...props}
          />
          {!isCurrent && separator !== false && <Separator separator={separatorValue} />}
        </>
      )}
    </Breadcrumb>
  )
}
function Separator({ separator = "chevron" }: { separator?: BreadcrumbsItemProps["separator"] }) {
  return (
    <span className="*:shrink-0 *:text-muted-foreground *:[svg]:size-3.5">
      {separator === "chevron" && <ChevronRightIcon />}
      {separator === "slash" && <span className="text-muted-foreground">/</span>}
    </span>
  )
}
Breadcrumbs.Item = BreadcrumbsItem

export type { BreadcrumbsItemProps, BreadcrumbsProps }
export { Breadcrumbs, BreadcrumbsItem }
