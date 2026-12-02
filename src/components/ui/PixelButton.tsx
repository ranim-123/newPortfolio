import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type PixelButtonVariant = "primary" | "violet" | "ghost";
type PixelButtonSize = "sm" | "md";

interface BaseProps {
  variant?: PixelButtonVariant;
  size?: PixelButtonSize;
  icon?: ReactNode;
  iconRight?: ReactNode;
  children: ReactNode;
  className?: string;
  href?: string;
  external?: boolean;
  sfx?: "click" | "open" | "close" | "success";
}

type LinkProps = BaseProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "children" | "className" | "href">;

type ButtonProps = BaseProps &
  Omit<
    ButtonHTMLAttributes<HTMLButtonElement>,
    "children" | "className" | "type"
  > & {
    type?: "button" | "submit" | "reset";
  };

export type PixelButtonProps = LinkProps | ButtonProps;

export function PixelButton(props: PixelButtonProps) {
  const {
    variant = "primary",
    size = "md",
    icon,
    iconRight,
    children,
    className,
    href,
    external,
    sfx = "click",
  } = props;

  const shared = {
    className: cn("pixel-btn", className),
    "data-variant": variant,
    "data-size": size,
    "data-sfx": sfx,
  };

  if (href) {
    const {
      variant: _variant,
      size: _size,
      icon: _icon,
      iconRight: _iconRight,
      children: _children,
      className: _className,
      href: _href,
      external: _external,
      sfx: _sfx,
      ...anchorProps
    } = props as LinkProps;
    const shouldOpenNewTab =
      external ?? /^https?:\/\//.test(href);

    return (
      <a
        {...anchorProps}
        {...shared}
        href={href}
        target={shouldOpenNewTab ? "_blank" : undefined}
        rel={shouldOpenNewTab ? "noopener noreferrer" : undefined}
      >
        {icon ? <span aria-hidden="true">{icon}</span> : null}
        <span>{children}</span>
        <span aria-hidden="true">
          {iconRight ?? (shouldOpenNewTab ? <ArrowUpRight size={13} /> : null)}
        </span>
      </a>
    );
  }

  const {
    variant: _variant,
    size: _size,
    icon: _icon,
    iconRight: _iconRight,
    children: _children,
    className: _className,
    href: _href,
    external: _external,
    sfx: _sfx,
    ...buttonProps
  } = props as ButtonProps;

  return (
    <button {...buttonProps} {...shared}>
      {icon ? <span aria-hidden="true">{icon}</span> : null}
      <span>{children}</span>
      {iconRight ? <span aria-hidden="true">{iconRight}</span> : null}
    </button>
  );
}
