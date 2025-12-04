# Task Tracker

A comprehensive task management application built with React, Redux, and TailwindCSS. Features include task organization, data visualization, undo/redo functionality, and full accessibility support.

## 🌟 Features

### Core Functionality

- ✅ **Task Management**: Create, read, update, and delete tasks
- ✅ **Task Status**: Toggle between active and completed states
- ✅ **Drag & Drop**: Reorder tasks with intuitive drag-and-drop
- 🔍 **Search**: Real-time search functionality
- 🏷️ **Categories**: Organize tasks (Personal, Work, Shopping, Health)
- ⚡ **Priority Levels**: High, Medium, and Low priority badges

### Advanced Features

- 📊 **Dashboard**: Visual analytics with charts and statistics
  - Total tasks, completion rate, active/completed counts
  - Pie chart for task status distribution
  - Bar charts for category and priority breakdown
- ↩️ **Undo/Redo**: Full history management (up to 20 actions)
- 💾 **Export/Import**: Save and restore tasks as JSON files
- 🔗 **Share**: Mock collaboration feature with shareable links
- ♿ **Accessibility**: Full keyboard navigation and ARIA labels

### UI/UX

- 📱 **Responsive Design**: Mobile-first approach
- 🎨 **Modern Interface**: Clean design with color-coded priorities
- 🌓 **Fixed Headers**: Smooth scrolling with sticky navigation
- 💫 **Smooth Transitions**: Polished user experience

## 🛠️ Tech Stack

- **Frontend Framework**: React 18 + Vite
- **State Management**: Redux Toolkit + Redux Undo
- **Styling**: TailwindCSS 3
- **Data Visualization**: Chart.js + react-chartjs-2
- **Drag & Drop**: @hello-pangea/dnd
- **Icons**: Lucide React
- **Data Persistence**: LocalStorage

## 📦 Installation

1. **Clone the repository**

```bash
git clone <your-repo-url>
cd TaskTracker
```

2. **Install dependencies**

```bash
npm install
```

3. **Run the development server**

```bash
npm run dev
```

4. **Build for production**

```bash
npm run build
```

## 🚀 Deployment on Vercel

1. Push your code to a GitHub repository

2. Go to [Vercel](https://vercel.com) and sign in

3. Click "New Project" and import your GitHub repository

4. Configure the project:

   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`

5. Click "Deploy" and wait for the build to complete

6. Your app will be live at `https://your-project-name.vercel.app`

### Environment Variables (if needed)

No environment variables are required for this application.

## 📖 Usage Guide

### Navigation

- **Dashboard**: View statistics and visual analytics
- **All Tasks**: See all tasks regardless of status
- **Active**: View only incomplete tasks
- **Completed**: View only finished tasks

### Keyboard Shortcuts

- `Tab`: Navigate between elements
- `Enter/Space`: Activate buttons
- `Escape`: Close modals
- `Ctrl+Z`: Undo last action
- `Ctrl+Y`: Redo last undone action

### Managing Tasks

1. **Add Task**: Click "Add Task" button or use the '+' icon
2. **Edit Task**: Click the edit icon on any task card
3. **Delete Task**: Click the trash icon on any task card
4. **Toggle Status**: Click the checkbox to mark as complete/incomplete
5. **Reorder**: Drag and drop tasks to rearrange them

### Data Management

- **Export**: Click "Export Tasks" in the sidebar to download JSON
- **Import**: Click "Import Tasks" and select a JSON file
- **Share**: Click the share icon in the task list header

## 📁 Project Structure

```
TaskTracker/
├── src/
│   ├── components/
│   │   ├── Dashboard.jsx          # Analytics dashboard
│   │   ├── Layout.jsx              # Main layout wrapper
│   │   ├── Sidebar.jsx             # Navigation sidebar
│   │   ├── TaskList.jsx            # Task list container
│   │   ├── TaskItem.jsx            # Individual task card
│   │   ├── TaskModal.jsx           # Add/Edit task modal
│   │   ├── UndoRedoControls.jsx    # Undo/Redo buttons
│   │   ├── ExportImport.jsx        # Export/Import functionality
│   │   └── ShareModal.jsx          # Share modal
│   ├── store/
│   │   ├── store.js                # Redux store configuration
│   │   └── taskSlice.js            # Task state management
│   ├── App.jsx                     # Root component
│   ├── main.jsx                    # Entry point
│   └── index.css                   # Global styles
├── public/
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.js
└── README.md
```

## 🎯 Features in Detail

### Dashboard Analytics

- **Statistics Cards**: Quick overview of task metrics
- **Visual Charts**:
  - Task status distribution (Pie chart)
  - Tasks by category (Bar chart)
  - Tasks by priority (Bar chart)

### Undo/Redo System

- Powered by Redux Undo
- Tracks up to 20 actions
- Excludes initial data load from history
- Works with: Add, Edit, Delete, Toggle, Reorder

### Accessibility Features

- Full keyboard navigation support
- ARIA labels on all interactive elements
- Proper focus management
- Screen reader compatible
- Semantic HTML structure

## 🔧 Configuration

### Tailwind Configuration

Custom Tailwind configuration is available in `tailwind.config.js` for:

- Custom colors
- Extended spacing
- Custom breakpoints

### Redux Store

The Redux store uses:

- Redux Toolkit for simplified Redux logic
- Redux Undo for history management
- LocalStorage middleware for persistence

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- React Team for the amazing framework
- Redux Team for state management tools
- TailwindCSS for the utility-first CSS framework
- Chart.js for beautiful charts
- Lucide for the icon set

## 🔗 Links

- **Live Demo**: [Add your Vercel URL here]
- **Repository**: [Add your GitHub URL here]
- **Issues**: [Add your GitHub Issues URL here]

## 📧 Contact

For questions or feedback, please reach out:

- **Developer**: [Your Name]
- **Email**: [Your Email]
- **GitHub**: [Your GitHub Profile]

---

Made with ❤️ using React, Redux, and TailwindCSS
