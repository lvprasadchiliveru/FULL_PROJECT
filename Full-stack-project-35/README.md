# Student Group Project Management Platform

A complete, high-fidelity web application for managing student group projects with a premium blue glassmorphism design.

## 🎨 Design Features

- **Premium Blue Glass Aesthetic**: Modern glassmorphism design with deep blue gradient background (#0F172A → #1E3A8A)
- **Soft Purple Accents**: Elegant purple highlights (#7C3AED) throughout the interface
- **Frosted Glass Cards**: Semi-transparent surfaces with blur effects and soft shadows
- **Smooth Animations**: Fade-in effects, hover transitions, and interactive elements
- **Professional Typography**: Inter and Poppins fonts for clean, readable text
- **Responsive Design**: Desktop-first with sidebar + top navbar layout

## 👥 User Roles

### 1. Admin (Teacher)
Full control over projects, students, and grading with comprehensive management tools.

### 2. Student
Complete project management interface with task tracking, team collaboration, and submissions.

## 📱 Application Structure

### Authentication Module
- ✅ **Login Page**: Premium glass card with role selection, remember me, and password visibility toggle
- ✅ **Registration Page**: Complete signup form with validation and role selection

### Admin Dashboard
- ✅ **Dashboard**: Overview with stats, charts (project progress, weekly activity), recent activities, and upcoming deadlines
- ✅ **Manage Projects**: Grid view of all projects with search, filters, and CRUD operations
- ✅ **Create Project**: Comprehensive form with file uploads, group assignment, and deadline setting
- ✅ **Assign Groups**: Team management with member details and group organization
- ✅ **Monitor Progress**: Visual progress tracking with charts (pie chart, bar chart) and project status
- ✅ **Submissions**: Review student submissions with approve/reject functionality and grading
- ✅ **Feedback**: Message center for responding to student questions and providing guidance
- ✅ **Settings**: Account settings, notification preferences, security options, and password management

### Student Dashboard
- ✅ **Dashboard**: Personal overview with assigned projects, task statistics, activity chart, and deadlines
- ✅ **My Projects**: View all assigned projects with progress tracking
- ✅ **Tasks**: Task management with Kanban-style interface, add/edit/delete functionality
- ✅ **Milestones**: Timeline view of project milestones with completion tracking
- ✅ **Team Members**: View team roster with online status, contact info, and messaging options
- ✅ **Submit Work**: File upload interface with drag-and-drop, submission history, and teacher feedback
- ✅ **Messages**: Real-time chat interface with team members and instructors
- ✅ **Profile**: Personal information, statistics, achievements, and editable profile settings

### Shared Pages
- ✅ **Project Details**: Comprehensive project view with team members, milestones, files, and discussion board

## 🛠️ Technical Implementation

### Tech Stack
- **React 18.3.1** with TypeScript
- **React Router 7.13.0** for navigation
- **Tailwind CSS 4.x** for styling
- **Recharts 2.15.2** for data visualization
- **Lucide React** for icons
- **Motion/React** for animations

### Project Structure
```
/src
  /app
    /components          # Reusable components
      - Sidebar.tsx      # Navigation sidebar for both roles
      - Header.tsx       # Top navigation bar
      - GlassCard.tsx    # Reusable glass card component
      - LoadingSpinner.tsx
    /layouts
      - AdminLayout.tsx  # Admin page layout wrapper
      - StudentLayout.tsx # Student page layout wrapper
    /pages
      - Login.tsx        # Authentication
      - Register.tsx     # User registration
      - ProjectDetails.tsx # Shared project detail view
      /admin             # Admin-specific pages
        - Dashboard.tsx
        - Projects.tsx
        - CreateProject.tsx
        - Groups.tsx
        - Progress.tsx
        - Submissions.tsx
        - Feedback.tsx
        - Settings.tsx
      /student           # Student-specific pages
        - Dashboard.tsx
        - Projects.tsx
        - Tasks.tsx
        - Milestones.tsx
        - Team.tsx
        - Submit.tsx
        - Messages.tsx
        - Profile.tsx
    - routes.tsx         # Route configuration
    - App.tsx            # Main app component
  /styles
    - fonts.css          # Google Fonts (Inter, Poppins)
    - tailwind.css       # Custom glass styles and animations
    - theme.css          # Design tokens
    - index.css          # Style imports
```

## 🎯 Key Features

### For Administrators
- Create and assign projects to student groups
- Monitor real-time progress across all projects
- Review and grade student submissions
- Provide feedback and communicate with students
- Manage student groups and team assignments
- View comprehensive analytics and reports

### For Students
- View assigned projects and deadlines
- Manage tasks with progress tracking
- Track project milestones
- Collaborate with team members
- Submit work and receive feedback
- Real-time messaging with team and instructors
- Personal profile and achievement tracking

## 🎨 Design System

### Colors
- **Primary Blue**: #3b82f6 (Blue-600)
- **Accent Purple**: #7c3aed (Purple-600)
- **Background Gradient**: #0F172A → #1E3A8A
- **Glass Effect**: rgba(255, 255, 255, 0.1) with 20px blur

### Typography
- **Headings**: Poppins (Medium to Bold)
- **Body**: Inter (Regular to Medium)
- **Base Size**: 16px

### Spacing & Borders
- **Border Radius**: 14px - 22px (smooth, rounded)
- **Card Padding**: 24px - 32px
- **Grid Gaps**: 24px

### Interactive Elements
- Smooth hover transitions (200ms-300ms)
- Glow effects on primary buttons
- Scale transforms on cards
- Pulse animations on status indicators

## 🚀 Getting Started

1. All routes are configured in `/src/app/routes.tsx`
2. Login page is the default route (`/`)
3. After login:
   - Admins navigate to `/admin`
   - Students navigate to `/student`

## 📊 Data Visualization

- **Bar Charts**: Project progress comparison
- **Line Charts**: Weekly activity tracking
- **Pie Charts**: Task distribution
- **Progress Bars**: Individual project completion
- **Timeline Views**: Milestone tracking

## ✨ UI/UX Highlights

- **Glassmorphism**: Modern frosted glass effect throughout
- **Smooth Animations**: Fade-in effects and smooth transitions
- **Interactive States**: Hover effects, active states, and loading indicators
- **Visual Hierarchy**: Clear information architecture with proper spacing
- **Accessibility**: High contrast text on glass backgrounds
- **Responsive Grid**: Adaptive layouts for different screen sizes

## 🎓 Use Cases

Perfect for:
- University project management
- Team collaboration tracking
- Student assignment submission
- Progress monitoring and reporting
- Academic communication platform
- Project milestone tracking

---

**Built with modern web technologies and a focus on user experience.**
