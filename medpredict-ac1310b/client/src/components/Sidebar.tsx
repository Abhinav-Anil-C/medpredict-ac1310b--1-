import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  Home,
  Info,
  BarChart,
  TableProperties,
  Menu,
  X,
  Calendar,
  Activity
} from "lucide-react";
import { cn } from "@/lib/utils";

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { icon: Home, label: "Home", path: "/" },
    { icon: Info, label: "About Us", path: "/about" },
    { icon: TableProperties, label: "Pregnancy Risk", path: "/pregnancy-risk" },
    { icon: Calendar, label: "Appointments", path: "/appointments" },
    { icon: BarChart, label: "Dashboard", path: "/dashboard" },
    { icon: Activity, label: "Health Metrics", path: "/health-metrics" },
  ];

  return (
    <div
      className={cn(
        "fixed left-0 top-0 z-40 h-screen border-r bg-background/80 backdrop-blur-sm transition-all duration-300",
        collapsed ? "w-16" : "w-64"
      )}
    >
      <div className="flex h-16 items-center justify-between border-b px-4">
        {!collapsed && (
          <div className="font-bold text-xl text-primary">MedPredict</div>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="rounded-full p-2 hover:bg-accent"
        >
          {collapsed ? (
            <Menu className="h-5 w-5" />
          ) : (
            <X className="h-5 w-5" />
          )}
        </button>
      </div>

      <div className="flex flex-col p-2 mt-4">
        {!collapsed && (
          <div className="px-4 py-2 text-sm text-muted-foreground">
            Choose an option from the menu below to get started:
          </div>
        )}

        <div className="space-y-1 mt-2">
          {menuItems.map((item) => (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={cn(
                "flex w-full items-center rounded-md px-3 py-2 text-sm font-medium transition-colors",
                location.pathname === item.path
                  ? "bg-accent text-accent-foreground"
                  : "hover:bg-accent hover:text-accent-foreground"
              )}
            >
              <item.icon className={cn("h-5 w-5", collapsed ? "mx-auto" : "mr-2")} />
              {!collapsed && <span>{item.label}</span>}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}