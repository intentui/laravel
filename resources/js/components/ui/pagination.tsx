import { Link as InertiaLink, type InertiaLinkProps } from "@inertiajs/react"
import { twMerge as cn } from "tailwind-merge"
import { type ButtonProps, buttonStyles } from "@/components/ui/button"

function Link(props: InertiaLinkProps) {
  return <InertiaLink {...props} preserveScroll prefetch />
}
function Pagination({ className, ref, ...props }: React.ComponentProps<"nav">) {
  return (
    <nav
      data-slot="pagination"
      aria-label="pagination"
      className={cn(
        "mx-auto flex w-full items-center justify-center gap-(--pagination-gap) [--pagination-gap:--spacing(2)] [--section-radius:calc(var(--radius-lg)-1px)] **:data-[slot=control]:w-auto",
        "**:data-[slot=pagination-item]:cursor-default",
        className,
      )}
      ref={ref}
      {...props}
    />
  )
}
function PaginationSection({ className, ref, ...props }: React.ComponentProps<"ul">) {
  return (
    <li data-slot="pagination-section">
      <ul ref={ref} className={cn("flex h-full gap-1.5 text-sm/6", className)} {...props} />
    </li>
  )
}
function PaginationList({ className, ref, ...props }: React.ComponentProps<"ul">) {
  return (
    <ul
      ref={ref}
      data-slot="pagination-list"
      aria-label={props["aria-label"] || "Pagination"}
      className={cn("flex gap-1.25", className)}
      {...props}
    />
  )
}
interface PaginationItemProps
  extends Omit<InertiaLinkProps, "children" | "size">,
    Pick<ButtonProps, "isCircle" | "size" | "intent"> {
  className?: string
  isCurrent?: boolean
  children?: string | number
}
function PaginationItem({
  className,
  intent = "plain",
  size = "sm",
  isCircle,
  isCurrent,
  ...props
}: PaginationItemProps) {
  return (
    <li>
      <Link
        data-slot="pagination-item"
        href={isCurrent ? undefined : props.href}
        aria-current={isCurrent ? "page" : undefined}
        className={buttonStyles({
          size,
          isCircle,
          intent: isCurrent ? "outline" : intent,
          className: cn("touch-target min-w-9 shrink-0", className),
        })}
        {...props}
      />
    </li>
  )
}
interface PaginationAttributesProps
  extends Omit<InertiaLinkProps, "className" | "size">,
    Pick<ButtonProps, "size" | "isCircle" | "intent"> {
  className?: string
}
function PaginationFirst({
  className,
  children,
  size = "sq-sm",
  intent = "outline",
  isCircle,
  ...props
}: PaginationAttributesProps) {
  return (
    <li>
      <Link
        data-slot="pagination-item"
        aria-label="First page"
        className={buttonStyles({
          size: children ? "sm" : size,
          isCircle,
          intent,
          className: cn("shrink-0", className),
        })}
        {...props}
      >
        <>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width={16}
            height={16}
            fill="none"
            viewBox="0 0 25 24"
            aria-hidden="true"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.5"
              d="m17.5 18-6-6 6-6m-10 0v12"
            />
          </svg>
          {children}
        </>
      </Link>
    </li>
  )
}
function PaginationPrevious({
  className,
  children,
  size = "sq-sm",
  intent = "outline",
  isCircle = false,
  ...props
}: PaginationAttributesProps) {
  return (
    <li>
      <Link
        data-slot="pagination-item"
        aria-label="Previous page"
        className={buttonStyles({
          size: children ? "sm" : size,
          isCircle,
          intent,
          className: cn("shrink-0", className),
        })}
        {...props}
      >
        <>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 20 20"
            fill="currentColor"
            aria-hidden="true"
          >
            <path
              fillRule="evenodd"
              d="M11.78 5.22a.75.75 0 0 1 0 1.06L8.06 10l3.72 3.72a.75.75 0 1 1-1.06 1.06l-4.25-4.25a.75.75 0 0 1 0-1.06l4.25-4.25a.75.75 0 0 1 1.06 0Z"
              clipRule="evenodd"
            />
          </svg>
          {children}
        </>
      </Link>
    </li>
  )
}
function PaginationNext({
  className,
  children,
  size = "sq-sm",
  intent = "outline",
  isCircle = false,
  ...props
}: PaginationAttributesProps) {
  return (
    <li>
      <Link
        data-slot="pagination-item"
        aria-label="Next page"
        className={buttonStyles({
          size: children ? "sm" : size,
          isCircle,
          intent,
          className: cn("shrink-0", className),
        })}
        {...props}
      >
        <>
          {children}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 20 20"
            fill="currentColor"
            aria-hidden="true"
          >
            <path
              fillRule="evenodd"
              d="M8.22 5.22a.75.75 0 0 1 1.06 0l4.25 4.25a.75.75 0 0 1 0 1.06l-4.25 4.25a.75.75 0 0 1-1.06-1.06L11.94 10 8.22 6.28a.75.75 0 0 1 0-1.06Z"
              clipRule="evenodd"
            />
          </svg>
        </>
      </Link>
    </li>
  )
}
function PaginationLast({
  className,
  children,
  size = "sq-sm",
  intent = "outline",
  isCircle = false,
  ...props
}: PaginationAttributesProps) {
  return (
    <li>
      <Link
        data-slot="pagination-item"
        aria-label="Last page"
        className={buttonStyles({
          size: children ? "sm" : size,
          isCircle,
          intent,
          className: cn("shrink-0", className),
        })}
        {...props}
      >
        <>
          {children}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width={16}
            height={16}
            fill="none"
            viewBox="0 0 25 24"
            className="intentui-icons size-4"
            aria-hidden="true"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.5"
              d="m7.5 18 6-6-6-6m10 0v12"
            />
          </svg>
        </>
      </Link>
    </li>
  )
}
function PaginationSpacer({ className, ref, ...props }: React.ComponentProps<"div">) {
  return <div aria-hidden ref={ref} className={cn("flex-1", className)} {...props} />
}
function PaginationGap({
  className,
  children = <>&hellip;</>,
  ...props
}: React.ComponentProps<"li">) {
  return (
    <li
      data-slot="pagination-gap"
      className={cn(
        "w-9 select-none text-center font-semibold text-foreground text-sm/6 outline-hidden",
        className,
      )}
      {...props}
      aria-hidden
    >
      {children}
    </li>
  )
}
function PaginationLabel({ className, ref, ...props }: React.ComponentProps<"li">) {
  return (
    <li
      ref={ref}
      data-slot="pagination-label"
      className={cn(
        "min-w-4 self-center text-foreground *:[strong]:font-medium *:[strong]:text-foreground",
        className,
      )}
      {...props}
    />
  )
}
function PaginationInfo({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      className={cn(
        "text-muted-foreground text-sm/6 *:[strong]:font-medium *:[strong]:text-foreground",
        className,
      )}
      {...props}
    />
  )
}

export {
  Pagination,
  PaginationFirst,
  PaginationGap,
  PaginationInfo,
  PaginationItem,
  PaginationLabel,
  PaginationLast,
  PaginationList,
  PaginationNext,
  PaginationPrevious,
  PaginationSection,
  PaginationSpacer,
}
