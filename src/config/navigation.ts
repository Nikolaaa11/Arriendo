import {
  LayoutDashboard, CalendarDays, BookOpen, Users,
  Settings, BarChart3, Home, User, FileText,
} from "lucide-react";

export const adminNavigation = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Reservas", href: "/dashboard/reservas", icon: BookOpen },
  { label: "Calendario", href: "/dashboard/calendario", icon: CalendarDays },
  { label: "Arrendatarios", href: "/dashboard/arrendatarios", icon: Users },
  { label: "Reportes", href: "/dashboard/reportes", icon: BarChart3 },
  { label: "Configuración", href: "/dashboard/configuracion", icon: Settings },
];

export const tenantNavigation = [
  { label: "Mi Cuenta", href: "/mi-cuenta", icon: Home },
  { label: "Mis Reservas", href: "/mi-cuenta/mis-reservas", icon: BookOpen },
  { label: "Perfil", href: "/mi-cuenta/perfil", icon: User },
];

export const marketingNavigation = [
  { label: "Inicio", href: "/" },
  { label: "Disponibilidad", href: "/disponibilidad" },
  { label: "Galería", href: "/#galeria" },
  { label: "Contacto", href: "/contacto" },
];
