# Axis Website - Complete Flow Documentation

## 🏗️ Architecture & Tech Stack
- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: React hooks + localStorage (for demo)
- **Navigation**: Next.js router

## 📱 Complete User Flow

### 1. **Home Page** (`/`)
- Modern gradient hero section with animated text
- Features grid with smooth hover animations
- Call-to-action buttons with micro-interactions
- Sticky navigation bar with backdrop blur

**Key Features**:
- Smooth scroll behavior enabled
- Responsive design for all screen sizes
- Gradient color scheme (pink → blue)
- Clean, professional layout

### 2. **Personal Information Form** (`/form`)
- Clean form with smooth transitions
- Fields: Full Name, Email, Phone, Address
- Client-side validation
- Data persistence using localStorage
- Back navigation button

**Key Features**:
- Focus states with pink/blue rings
- Form validation on submission
- Auto-saves form data

### 3. **Cards Selection Page** (`/cards`)
- 6 beautiful cards in responsive grid
- Card hover animations (scale + shadow)
- Image zoom effects on hover
- Selection indicator with ring animation
- Disabled state until card is selected

**Key Features**:
- Card designs with price tags
- Smooth card selection interactions
- Visual feedback for selected items
- Responsive grid (1 → 2 → 3 columns)

### 4. **OTP Verification Page** (`/verify-otp`)
- 6-digit OTP input with auto-focus
- Backspace handling and auto-advance
- Resend OTP functionality
- Success state animation
- Auto-redirect after verification

**Key Features**:
- OTP input with individual digit fields
- Loading state during verification
- Success modal with checkmark
- Auto redirect to home on success

## 🎨 Design System

### Colors
- Primary Gradient: `pink-600 → blue-600`
- Background: Light gradient `pink-50 → white → blue-50`
- Cards: White with soft shadows
- Text: Gray scale hierarchy

### Animations
- Smooth scroll
- Hover transforms (`scale-105`, `translate-y-2`)
- Shadow transitions
- Focus states with ring animations
- Image scale on hover

### Typography
- Hero: 5xl-7xl gradient text
- Headings: Bold with proper hierarchy
- Body: Clean, readable font sizes

## 📁 Project Structure
```
Axis/
├── src/
│   ├── app/
│   │   ├── page.tsx           # Home page
│   │   ├── layout.tsx         # Root layout
│   │   ├── globals.css        # Global styles
│   │   ├── form/
│   │   │   └── page.tsx       # Form page
│   │   ├── cards/
│   │   │   └── page.tsx       # Cards page
│   │   └── verify-otp/
│   │       └── page.tsx       # OTP page
│   ├── components/            # (Ready for future components)
│   └── lib/                   # (Ready for utilities)
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── next.config.js
```

## 🚀 Getting Started

### Installation
```bash
npm install
```

### Development
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000)

### Production Build
```bash
npm run build
npm start
```

## ✨ Key Features Implemented

✅ **Smooth User Flow**: Home → Form → Cards → OTP → Home  
✅ **Modern UI**: Gradients, shadows, animations  
✅ **Responsive Design**: Mobile, tablet, desktop  
✅ **Interactive Elements**: Hover, click, focus states  
✅ **Data Persistence**: localStorage for demo purposes  
✅ **TypeScript**: Full type safety  
✅ **Tailwind CSS**: Utility-first styling  
✅ **Next.js 14**: App Router structure  

## 🔧 Customization Points

- **Colors**: Modify gradient values in component files
- **Images**: Replace card images in `/src/app/cards/page.tsx`
- **Form Fields**: Add/remove fields in `/src/app/form/page.tsx`
- **Cards**: Modify card data array in cards page
- **OTP Length**: Change digit count in OTP page

## 📱 Future Enhancements (MERN Stack Ready)

- Backend API with Express.js
- MongoDB database integration
- User authentication
- Real OTP sending (SMS/Email)
- Payment integration
- User dashboard
- Admin panel
