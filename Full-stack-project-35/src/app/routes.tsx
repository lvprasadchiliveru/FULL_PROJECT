import { createBrowserRouter } from "react-router";
import { Login } from "./pages/Login";
import { Register } from "./pages/Register";
import { AdminDashboard } from "./pages/admin/Dashboard";
import { AdminProjects } from "./pages/admin/Projects";
import { AdminCreateProject } from "./pages/admin/CreateProject";
import { AdminGroups } from "./pages/admin/Groups";
import { AdminProgress } from "./pages/admin/Progress";
import { AdminSubmissions } from "./pages/admin/Submissions";
import { AdminFeedback } from "./pages/admin/Feedback";
import { AdminSettings } from "./pages/admin/Settings";
import { StudentDashboard } from "./pages/student/Dashboard";
import { StudentProjects } from "./pages/student/Projects";
import { StudentTasks } from "./pages/student/Tasks";
import { StudentMilestones } from "./pages/student/Milestones";
import { StudentTeam } from "./pages/student/Team";
import { StudentSubmit } from "./pages/student/Submit";
import { StudentMessages } from "./pages/student/Messages";
import { StudentProfile } from "./pages/student/Profile";
import { ProjectDetails } from "./pages/ProjectDetails";
import { AdminLayout } from "./layouts/AdminLayout";
import { StudentLayout } from "./layouts/StudentLayout";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Login,
  },
  {
    path: "/register",
    Component: Register,
  },
  {
    path: "/admin",
    Component: AdminLayout,
    children: [
      { index: true, Component: AdminDashboard },
      { path: "projects", Component: AdminProjects },
      { path: "projects/create", Component: AdminCreateProject },
      { path: "projects/:id", Component: ProjectDetails },
      { path: "groups", Component: AdminGroups },
      { path: "progress", Component: AdminProgress },
      { path: "submissions", Component: AdminSubmissions },
      { path: "feedback", Component: AdminFeedback },
      { path: "settings", Component: AdminSettings },
    ],
  },
  {
    path: "/student",
    Component: StudentLayout,
    children: [
      { index: true, Component: StudentDashboard },
      { path: "projects", Component: StudentProjects },
      { path: "projects/:id", Component: ProjectDetails },
      { path: "tasks", Component: StudentTasks },
      { path: "milestones", Component: StudentMilestones },
      { path: "team", Component: StudentTeam },
      { path: "submit", Component: StudentSubmit },
      { path: "messages", Component: StudentMessages },
      { path: "profile", Component: StudentProfile },
    ],
  },
]);
