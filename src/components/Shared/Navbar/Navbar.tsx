"use client";

import {
  Heart,
  Home,
  Info,
  LayoutDashboard,
  LogOut,
  Menu,
  Package,
  Phone,
  Search,
  ShoppingCart,
  User,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

import logo from "../../../assets/logo/logo.png";
import { isAdminRole } from "@/constants/role";
import useDebounce from "@/hooks/useDebounce";
import { cn } from "@/lib/utils";
import { TUser } from "@/types";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import LogoutButton from "../UI/LogoutButton";

type NavLink = {
  label: string;
  icon: typeof Home;
  url: string;
};

const getInitials = (name: string) =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("") || "U";

const CountBadge = ({ count }: { count: number }) => {
  if (count <= 0) return null;
  return (
    <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-semibold leading-none text-white">
      {count > 99 ? "99+" : count}
    </span>
  );
};

const SearchBar = ({
  id,
  value,
  onChange,
}: {
  id: string;
  value: string;
  onChange: (value: string) => void;
}) => (
  <div className="relative w-full">
    <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
    <Input
      id={id}
      type="search"
      placeholder="Search products…"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      aria-label="Search products"
      className="h-10 rounded-full bg-muted/50 pl-9"
    />
  </div>
);

const Navbar = ({
  user,
  cartItemCount,
  wishlistItemCount,
}: {
  user: TUser;
  cartItemCount: number;
  wishlistItemCount: number;
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const cartCount = cartItemCount;
  const wishlistCount = wishlistItemCount;

  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();

  const initialSearch = searchParams.get("searchTerm") || "";
  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const hasTyped = useRef(false);

  const debouncedSearchTerm = useDebounce(searchTerm, 500);

  useEffect(() => {
    if (!hasTyped.current) return;

    const params = new URLSearchParams(searchParams.toString());

    if (debouncedSearchTerm) {
      params.set("searchTerm", debouncedSearchTerm);
    } else {
      params.delete("searchTerm");
    }

    const query = params.toString();
    router.push(`/products${query ? `?${query}` : ""}`);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearchTerm]);

  const navLinks: NavLink[] = [
    { label: "Home", icon: Home, url: "/" },
    { label: "Shop", icon: Package, url: "/products" },
    { label: "About Us", icon: Info, url: "/about" },
    { label: "Contacts", icon: Phone, url: "/contacts" },
  ];

  const isActive = (url: string) =>
    url === "/" ? pathname === "/" : pathname.startsWith(url);

  const dashboardHref =
    isAdminRole(user?.role) ? "/admin-dashboard" : "/dashboard";

  const onSearchChange = (value: string) => {
    hasTyped.current = true;
    setSearchTerm(value);
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Desktop Navigation */}
        <div className="hidden h-16 items-center gap-6 md:flex">
          {/* Brand */}
          <Link
            href="/"
            className="flex shrink-0 items-center rounded-md outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
            aria-label="Techno Vision home"
          >
            <Image
              src={logo.src}
              alt="Techno Vision logo"
              width={120}
              height={80}
              className="h-10 w-auto rounded-lg"
              priority
            />
          </Link>

          {/* Primary links */}
          <div className="flex items-center gap-1">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const active = isActive(link.url);
              return (
                <Link
                  key={link.label}
                  href={link.url}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex items-center gap-2 whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium transition-colors outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50",
                    active
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:bg-accent hover:text-foreground",
                  )}
                >
                  <Icon className="size-4" />
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* Search */}
          <div className="mx-auto w-full max-w-md">
            <SearchBar
              id="desktop-search"
              value={searchTerm}
              onChange={onSearchChange}
            />
          </div>

          {/* Actions */}
          <div className="flex shrink-0 items-center gap-1">
            {user && (
              <Button
                asChild
                variant="ghost"
                size="icon"
                className="relative"
                aria-label={`Wishlist${wishlistCount > 0 ? `, ${wishlistCount} items` : ""}`}
              >
                <Link href="/wishlist">
                  <Heart className="size-5" />
                  <CountBadge count={wishlistCount} />
                </Link>
              </Button>
            )}

            <Button
              asChild
              variant="ghost"
              size="icon"
              className="relative"
              aria-label={`Cart${cartCount > 0 ? `, ${cartCount} items` : ""}`}
            >
              <Link href="/cart">
                <ShoppingCart className="size-5" />
                <CountBadge count={cartCount} />
              </Link>
            </Button>

            {!user ? (
              <Button asChild size="sm" className="ml-2">
                <Link href="/login">
                  <User className="size-4" />
                  Login
                </Link>
              </Button>
            ) : (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="ml-1 rounded-full"
                    aria-label="Account menu"
                  >
                    <Avatar size="sm">
                      {user.image && (
                        <AvatarImage src={user.image} alt={user.name} />
                      )}
                      <AvatarFallback className="bg-primary/10 text-primary">
                        {getInitials(user.name)}
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel className="flex flex-col gap-0.5">
                    <span className="truncate text-sm font-medium">
                      {user.name}
                    </span>
                    <span className="truncate text-xs font-normal text-muted-foreground">
                      {user.email}
                    </span>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild className="cursor-pointer">
                    <Link href={dashboardHref}>
                      <LayoutDashboard />
                      Dashboard
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild className="cursor-pointer">
                    <Link href="/wishlist">
                      <Heart />
                      Wishlist
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem variant="destructive">
                    <LogOut />
                    <LogoutButton isButton={false} />
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="flex h-14 items-center gap-2 md:hidden">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="shrink-0"
                aria-label="Open menu"
              >
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-80 p-0">
              <SheetHeader className="border-b border-border">
                <SheetTitle asChild>
                  <Link
                    href="/"
                    onClick={() => setIsOpen(false)}
                    className="flex items-center gap-2"
                  >
                    <Image
                      src={logo.src}
                      alt="Techno Vision logo"
                      width={100}
                      height={64}
                      className="h-9 w-auto rounded-lg"
                    />
                    <span className="text-base font-bold text-foreground">
                      Techno Vision
                    </span>
                  </Link>
                </SheetTitle>
              </SheetHeader>

              <div className="flex flex-col gap-1 px-3">
                {navLinks.map((link) => {
                  const Icon = link.icon;
                  const active = isActive(link.url);
                  return (
                    <SheetClose asChild key={link.label}>
                      <Link
                        href={link.url}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors",
                          active
                            ? "bg-primary/10 text-primary"
                            : "text-foreground hover:bg-accent",
                        )}
                      >
                        <Icon className="size-4" />
                        {link.label}
                      </Link>
                    </SheetClose>
                  );
                })}

                <div className="my-2 h-px bg-border" />

                {user && (
                  <SheetClose asChild>
                    <Link
                      href={dashboardHref}
                      className="flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-accent"
                    >
                      <LayoutDashboard className="size-4" />
                      Dashboard
                    </Link>
                  </SheetClose>
                )}

                {user && (
                  <SheetClose asChild>
                    <Link
                      href="/wishlist"
                      className="flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-accent"
                    >
                      <Heart className="size-4" />
                      Wishlist
                      {wishlistCount > 0 && (
                        <span className="ml-auto rounded-full bg-primary px-2 py-0.5 text-xs font-semibold text-white">
                          {wishlistCount}
                        </span>
                      )}
                    </Link>
                  </SheetClose>
                )}

                <SheetClose asChild>
                  <Link
                    href="/cart"
                    className="flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-accent"
                  >
                    <ShoppingCart className="size-4" />
                    Cart
                    {cartCount > 0 && (
                      <span className="ml-auto rounded-full bg-primary px-2 py-0.5 text-xs font-semibold text-white">
                        {cartCount}
                      </span>
                    )}
                  </Link>
                </SheetClose>

                <div className="my-2 h-px bg-border" />

                {!user ? (
                  <SheetClose asChild>
                    <Link
                      href="/login"
                      className="flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-accent"
                    >
                      <User className="size-4" />
                      Login
                    </Link>
                  </SheetClose>
                ) : (
                  <div className="flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium text-destructive transition-colors hover:bg-destructive/10">
                    <LogOut className="size-4" />
                    <LogoutButton isButton={false} />
                  </div>
                )}
              </div>
            </SheetContent>
          </Sheet>

          {/* Search */}
          <div className="flex-1">
            <SearchBar
              id="mobile-search"
              value={searchTerm}
              onChange={onSearchChange}
            />
          </div>

          {/* Cart */}
          <Button
            asChild
            variant="ghost"
            size="icon"
            className="relative shrink-0"
            aria-label={`Cart${cartCount > 0 ? `, ${cartCount} items` : ""}`}
          >
            <Link href="/cart">
              <ShoppingCart className="size-5" />
              <CountBadge count={cartCount} />
            </Link>
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;