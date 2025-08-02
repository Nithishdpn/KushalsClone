import { Link, useLocation } from "wouter";
import { 
  LayoutDashboard, 
  Package, 
  ShoppingBag, 
  Users, 
  Layers, 
  Settings, 
  LogOut,
  Store,
  Image,
  BarChart3
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useAuth } from "@/lib/auth";

const navigation = [
  { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { name: "Products", href: "/admin/products", icon: Package },
  { name: "Collections", href: "/admin/collections", icon: Layers },
  { name: "Orders", href: "/admin/orders", icon: ShoppingBag },
  { name: "Customers", href: "/admin/customers", icon: Users },
  { name: "Analytics", href: "/admin/analytics", icon: BarChart3 },
  { name: "Banners", href: "/admin/banners", icon: Image },
  { name: "Stores", href: "/admin/stores", icon: Store },
];

export default function AdminSidebar() {
  const [location] = useLocation();
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
  };

  return (
    <div className="admin-sidebar w-64 flex flex-col">
      <div className="p-6">
        <Link href="/admin">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-kushal-gold rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">K</span>
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Kushal's</h2>
              <p className="text-xs text-gray-300">Admin Panel</p>
            </div>
          </div>
        </Link>
      </div>

      <Separator className="bg-gray-800" />

      <nav className="flex-1 px-4 py-6 space-y-2">
        {navigation.map((item) => {
          const isActive = location === item.href;
          return (
            <Link key={item.name} href={item.href}>
              <Button
                variant="ghost"
                className={`w-full justify-start text-left hover:bg-gray-800 hover:text-white ${
                  isActive 
                    ? 'bg-kushal-gold text-white hover:bg-kushal-gold' 
                    : 'text-gray-300'
                }`}
              >
                <item.icon className="mr-3 h-4 w-4" />
                {item.name}
              </Button>
            </Link>
          );
        })}
      </nav>

      <Separator className="bg-gray-800" />

      <div className="p-4 space-y-2">
        <Link href="/admin/settings">
          <Button
            variant="ghost"
            className="w-full justify-start text-gray-300 hover:bg-gray-800 hover:text-white"
          >
            <Settings className="mr-3 h-4 w-4" />
            Settings
          </Button>
        </Link>
        <Button
          variant="ghost"
          className="w-full justify-start text-gray-300 hover:bg-gray-800 hover:text-red-400"
          onClick={handleLogout}
        >
          <LogOut className="mr-3 h-4 w-4" />
          Logout
        </Button>
      </div>
    </div>
  );
}
