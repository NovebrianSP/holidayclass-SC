🎓 Holiday Class — Yayasan Smart Cendekia

A fast, responsive, static promotional landing page built for Yayasan Smart Cendekia to showcase and promote their school holiday programs: English Fun & Speaking, Junior Content Creator, and Robotic & Coding Basic.
Designed with a mobile-first approach to convert social media ad traffic into student registrations via embedded Google Forms and direct WhatsApp inquiries—without requiring a backend database.

✨ Key Features

• Program Showcase: Detailed breakdown of the three holiday classes (target age groups, learning objectives, and key highlights).
• Schedule & Pricing Transparency: Clear overview of class dates, session hours, foundation location, and regular vs. bundling pricing packages.
• Seamless Registration: Embedded responsive Google Form with a skeleton loader and a direct "Open in New Tab" fallback button for mobile users.
• Direct Admin Consultation: Floating WhatsApp button with pre-filled inquiry messages for parents.
• Interactive FAQ: Accordion-based frequently asked questions to address common parent inquiries.
• Zero-Database Architecture: All content, links, and schedules are centralized in a local configuration file (src/data/) for effortless updates.

🛠️ Tech Stack

• Framework: Vue 3 (Composition API)
• Build Tool: Vite
• Styling: Tailwind CSS v4
• UI Components: shadcn-vue
• Icons: Lucide Vue Next

🚀 Getting Started


Prerequisites

• Node.js (v18 or higher recommended)
• npm or pnpm

Installation

1. Clone the repositorybash
git clone https://github.com/username/sc-class.git
cd sc-class
Use code with caution.
2. Install dependenciesbash
npm install
Use code with caution.
3. Run the development serverbash
npm run dev
Use code with caution.
4. Build for productionbash
npm run build
Use code with caution.

⚙️ Configuration

To update class schedules, pricing, WhatsApp contact numbers, or Google Form URLs, edit the centralized data file inside src/data/.

📄 License

Developed for Yayasan Smart Cendekia. All rights reserved.