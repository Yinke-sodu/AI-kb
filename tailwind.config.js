/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // 设计稿色值 (Figma 提取)
        primary: "#4F46E5", // 主色 Indigo-600
        "primary-hover": "#DCDAFA",
        "primary-bg": "rgba(79,70,229,0.10)",

        // 背景
        "bg-page": "#F4F4F7",
        "bg-sidebar": "#FFFFFF",
        "bg-card": "#FFFFFF",

        // 文字色
        "text-title": "#0F172A",
        "text-title-2": "#171719",
        "text-primary": "#475569",
        "text-primary-2": "#181819",
        "text-secondary": "#5C5C61",
        "text-secondary-2": "#5D5C61",
        "text-tertiary": "#A4A3AA",
        "text-version": "#CFCFD5",

        // 边框
        "border-default": "#E2E8F0",
        "border-light": "#F4F4F7",
        "border-soft": "#E6E6EA",

        // 状态色
        "success-badge": "#25B57B",
        "success-bg": "#25B57B",
        "overlay": "rgba(0,0,0,0.60)",
      },
      borderRadius: {
        card: "12px",
        modal: "16px",
        btn: "8px",
        item: "8px",
        search: "12px",
      },
      fontFamily: {
        sans: [
          "'PingFang SC'",
          "'Microsoft YaHei'",
          "'Noto Sans SC'",
          "'Inter'",
          "system-ui",
          "sans-serif",
        ],
        inter: ["'Inter'", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(0,0,0,0.04), 0 1px 3px rgba(0,0,0,0.06)",
        modal: "0 20px 60px rgba(0,0,0,0.15)",
      },
    },
  },
  plugins: [],
};
