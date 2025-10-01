import { ShoppingCart } from "lucide-react";
import logo from "../../assets/Frontend_Assets/logo.png";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/store/cart";

type NavItem = {
  label: string;
  href: string;
};

const navItems: NavItem[] = [
  { label: "Shop", href: "/" },
  { label: "Men", href: "/men" },
  { label: "Women", href: "/women" },
  { label: "Kids", href: "/kid" },
];

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const getTotalItems = useCartStore((state) => state.getTotalItems());
  const isActive = (href: string) => location.pathname === href;
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/70">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:h-20 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <img src={logo} alt="Shopper logo" className="h-12" />
          <span className="text-lg font-semibold tracking-wide sm:text-2xl">
            SHOPPER
          </span>
        </Link>

        {/* Nav items */}
        <nav className="hidden gap-8 sm:ml-6 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.label}
              to={item.href}
              className={`group relative inline-flex items-center text-md font-medium text-muted-foreground transition-colors hover:text-foreground ${
                isActive(item.href) ? "!font-semibold" : ""
              }`}
              aria-current={isActive(item.href) ? "page" : undefined}
            >
              {item.label}
              <span
                className={[
                  "absolute -bottom-2 left-0 h-0.5 w-full rounded bg-red-500 transition-all duration-300",
                  isActive(item.href)
                    ? "opacity-100"
                    : "opacity-0 group-hover:opacity-100",
                ].join(" ")}
              />
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <Button
            className="hidden rounded-full border bg-secondary px-5 py-2  font-medium text-foreground shadow-sm transition-colors hover:bg-accent/60 active:scale-[0.99] md:inline-flex"
            onClick={() => {
              navigate("/login");
            }}
          >
            Login
          </Button>

          <Link
            to="/cart"
            className="relative inline-flex items-center justify-center rounded-full border p-2 text-foreground transition-colors hover:bg-accent/40"
            aria-label="Open cart"
          >
            <ShoppingCart className="h-5 w-5" />
            <span className="absolute -right-1 -top-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1.5 text-[10px] font-semibold text-white shadow-sm">
              {getTotalItems}
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
}
