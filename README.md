# 🌾 KisanMitra AI — Landing Page

India ka Pehla AI Khet Sahayak. Fasal rog detect karo, mandi bhav dekho, mausam ki salah lo — sab kuch ek jagah, bilkul free.

## 🚀 Quick Setup

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open in browser
# → http://localhost:5173
```

## 📁 Project Structure

```
src/
├── App.jsx              # Root component
├── main.jsx             # Entry point
├── index.css            # Tailwind + custom styles
├── components/
│   ├── Navbar.jsx       # Fixed navigation bar
│   ├── Hero.jsx         # Hero section with farmer SVG
│   ├── StatsBar.jsx     # Animated stats counter
│   ├── FeaturesGrid.jsx # 2x2 feature cards
│   ├── LiveDemo.jsx     # Interactive demo with 4 tabs
│   ├── HowItWorks.jsx   # 3-step process flow
│   ├── Testimonials.jsx # Farmer testimonials
│   └── Footer.jsx       # Site footer
```

## 🎨 Color Palette

| Name         | Hex       | Usage                    |
|-------------|-----------|--------------------------|
| Soil Dark   | `#3D2B1F` | Headings, primary text   |
| Soil Medium | `#6B4226` | Subtext, descriptions    |
| Leaf Green  | `#4A7C4E` | Primary buttons, accents |
| Leaf Light  | `#6BA368` | Hover states             |
| Sprout      | `#8FBA74` | Badges, tags             |
| Straw       | `#E8D5A3` | Card borders, light bg   |
| Clay        | `#C49A6C` | Secondary elements       |
| Cream       | `#FEFCF8` | Card backgrounds         |
| Page BG     | `#F5EDD8` | Main background          |

## 🛠️ Tech Stack

- **React.js** — Component-based UI
- **Tailwind CSS v4** — Utility-first styling
- **Lucide React** — Icons
- **Vite** — Build tool

## 🔌 API Configuration

The LiveDemo component connects to a backend API. Set the API URL via environment variable:

```bash
# .env file
VITE_API_URL=http://localhost:8000
```

### API Endpoints Used

| Method | Endpoint              | Description            |
|--------|----------------------|------------------------|
| POST   | `/disease/detect`    | Crop disease detection |
| GET    | `/mandi/prices`      | Market prices          |
| GET    | `/weather/advice`    | Weather-based advice   |
| GET    | `/schemes/list`      | Government schemes     |

## 📱 Features

- ✅ Mobile-first responsive design
- ✅ Smooth scroll navigation
- ✅ Animated stats counter (Intersection Observer)
- ✅ Scroll-reveal animations
- ✅ Interactive demo with 4 tabs
- ✅ File upload for disease detection
- ✅ Loading & error states on all API calls
- ✅ Earthy, farmer-friendly color palette
- ✅ Custom SVG farmer illustration
- ✅ No external image dependencies

## 📝 License

Free and open source — Made with ❤️ for Indian Farmers.
