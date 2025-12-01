import { lazy } from "react";



const Settings = lazy(() => import("../pages/private/settings"));
const Shortcuts = lazy(() => import("../pages/private/settings/shortcuts"));
const PersonalizedVoice = lazy(() => import("../pages/private/settings/personalizedVoice"));
const AutoLauched = lazy(() => import("../pages/private/settings/autoLauched"));
const AutoSend = lazy(() => import("../pages/private/settings/autoSend"));
const VideoCommunication = lazy(() => import("../pages/private/settings/videoCommunication"));
const Visibility = lazy(() => import("../pages/private/settings/visibility"));
const Activity = lazy(() => import("../pages/private/activity"));
const Details = lazy(() => import("../pages/private/activity/details"));
const Integration = lazy(() => import("../pages/private/integration"));

export const mainRoutes = [
  {
    path: "/",
    element: VideoCommunication,
    hasLayout: true,
    title: "Video Communication",
    breadcrumb: "Settings / Video Communication",
    parent: "/settings",
  },
  {
    path: "/settings",
    element: Settings,
    hasLayout: true,
    title: "Settings",
    breadcrumb: "Settings",
  },
  {
    path: "/settings/shortcuts",
    element: Shortcuts,
    hasLayout: true,
    title: "Shortcuts",
    breadcrumb: "Settings / Shortcuts",
    parent: "/settings",
  },
  {
    path: "/settings/personalized-voice",
    element: PersonalizedVoice,
    hasLayout: true,
    title: "Personalized Voice",
    breadcrumb: "Settings / Personalized Voice",
    parent: "/settings",
  },
  {
    path: "/settings/auto-launched",
    element: AutoLauched,
    hasLayout: true,
    title: "Auto Launched",
    breadcrumb: "Settings / Auto Launched",
    parent: "/settings",
  },
  {
    path: "/settings/auto-send",
    element: AutoSend,
    hasLayout: true,
    title: "Auto Send",
    breadcrumb: "Settings / Auto Send",
    parent: "/settings",
  },
  {
    path: "/settings/visibility",
    element: Visibility,
    hasLayout: true,
    title: "Visibility",
    breadcrumb: "Settings / Visibility",
    parent: "/settings",
  },

  {
    path: "/activity",
    element: Activity,
    hasLayout: true,
    title: "Activity",
    // breadcrumb: "Activity",
  },
  {
    path: "/activity/:id",
    element: Details,
    hasLayout: true,
    title: "Activity",
    breadcrumb: "Settings / Activity",
    parent: "/activity",
  },
  {
    path: "/integrations",
    element: Integration,
    hasLayout: true,
    title: "Integration",
    breadcrumb: "Settings / Integration",
    parent: "/settings",
  },
];
