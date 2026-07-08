# Point Cloud Visualization Dashboard

A high-performance web application built for visualizing large 3D point cloud datasets directly in the browser. The application combines React, TypeScript, and Three.js to deliver an interactive visualization experience with real-time controls and responsive design.

---

## Project Summary

This dashboard allows users to load and explore a large `.ply` point cloud file through an intuitive 3D environment. It provides camera interaction, visualization controls, rendering optimizations, and useful dataset information in a clean interface.

---

## Demo

**Live Application**

cloud-survey.netlify.app

**Source Code**

https://github.com/YOUR_USERNAME/point-cloud-dashboard

---

## Main Capabilities

- Render large Point Cloud (.PLY) datasets
- Interactive 3D navigation
- Mouse-based Zoom, Pan and Rotation
- Adjustable point size
- Transparency (Opacity) control
- Background color customization
- Real-time camera coordinates
- Dataset loading status
- Display total rendered points
- Responsive layout for desktop and laptop screens
- Optimized rendering for smoother performance

---

## Technology Stack

| Category | Technology |
|----------|------------|
| Frontend | React.js |
| Language | TypeScript |
| Build Tool | Vite |
| Styling | Tailwind CSS |
| 3D Engine | Three.js |
| React Renderer | React Three Fiber |
| Helper Library | React Three Drei |

---

## Application Structure

```text
src/
│
├── components/
│
├── hooks/
│
├── types/
│
├── App.tsx
├── main.tsx
└── index.css

public/
│
└── Road_Design_Charholi.ply
```

---

## Dataset Information

Dataset Name

**Road_Design_Charholi.ply**

Download Link

https://edu.3dbharat.com/storage/road/Road_Design_Charholi.ply

Since the dataset size is over **230 MB**, it cannot be stored inside the GitHub repository.

After downloading, copy the file into the following directory:

```text
public/Road_Design_Charholi.ply
```

---

## Local Setup

### Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/point-cloud-dashboard.git
```

### Open Project

```bash
cd point-cloud-dashboard
```

### Install Packages

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

Visit

```
http://localhost:5173
```

---

## Production Build

To create an optimized production build:

```bash
npm run build
```

---

## Functional Highlights

✔ Interactive 3D Scene

✔ Orbit Camera Controls

✔ Live Camera Position Tracking

✔ Adjustable Rendering Parameters

✔ Responsive User Interface

✔ Large Dataset Support

✔ Modern React Architecture

✔ Component-Based Design

---

## Assignment Coverage

| Feature | Completed |
|---------|-----------|
| Dashboard Layout | ✔ |
| Sidebar Navigation | ✔ |
| Header Section | ✔ |
| Point Cloud Loading | ✔ |
| 3D Rendering | ✔ |
| Zoom / Pan / Rotate | ✔ |
| Point Size Adjustment | ✔ |
| Opacity Adjustment | ✔ |
| Background Color Picker | ✔ |
| Loading Progress | ✔ |
| Camera Information | ✔ |
| Total Point Counter | ✔ |
| Responsive Design | ✔ |
| Performance Optimization | ✔ |

---

## Future Improvements

- Support multiple point cloud formats
- Drag & Drop file upload
- Measurement tools
- Object selection
- Minimap
- Grid visibility toggle
- Screenshot export
- Dark/Light theme switch

---

## Developer

**Saurabh Prakash Lakhan**

Java Full Stack Developer

React Developer

---

## License

This project was developed for learning and assignment purposes.
