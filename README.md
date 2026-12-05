# 🏡 WanderLust Homes

WanderLust Homes is a full-stack accommodation listing web application where users can explore places to stay, create listings, upload property images, and share reviews.

🌐 **Live Website:** https://wanderlust-homes-2.onrender.com

## ✨ Features

- User registration and login
- Secure authentication using Passport.js
- Create, edit, and delete property listings
- Upload property images using Cloudinary
- Search listings by location and title
- Browse listings by category
- Interactive maps using Mapbox
- Add and delete reviews
- Review ownership and authorization
- Flash messages for user feedback
- Dark and light mode
- Responsive user interface

## 🛠️ Technologies Used

**Frontend**
- HTML
- CSS
- JavaScript
- Bootstrap
- EJS

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- Passport.js

**Services and Tools**
- Cloudinary
- Mapbox
- Git and GitHub
- Render

## 📂 Project Structure

```text
WanderLust-Homes/
├── controller/
├── init/
├── models/
├── public/
├── routes/
├── utils/
├── views/
├── app.js
├── configuration.js
├── schema.js
├── package.json
└── README.md
```

## ⚙️ Installation and Setup

1. Clone the repository:

```bash
git clone https://github.com/rganganishwanth-arch/WanderLust-Homes.git
```

2. Open the project folder:

```bash
cd WanderLust-Homes
```

3. Install dependencies:

```bash
npm install
```

4. Create a `.env` file and configure the required environment variables:

```env
ATLAS_DB=your_mongodb_connection_string
SERECT=your_session_secret
MAP_BOX=your_mapbox_token
CLOUD_NAME=your_cloudinary_name
CLOUD_API_KEY=your_cloudinary_api_key
CLOUD_API_SECRET=your_cloudinary_api_secret
```

5. Start the application:

```bash
node app.js
```

6. Open in your browser:

```text
http://localhost:9080
```

## 🚀 Deployment

The application is deployed using Render and connected to GitHub for automatic deployment.

## 👨‍💻 Author

**WanderLust Homes – Full Stack Web Development Project**

## 📄 License

This project is created for educational and learning purposes.
