Nepal Tourism - Setup Guide
Quick Setup
1. Install Dependencies
Backend:

bash
cd backend
npm install
Frontend:

bash
cd frontend
npm install
2. Configure Environment
Backend .env file:

env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/nepal_tourism
3. Start MongoDB
bash
# On Mac:
brew services start mongodb-community

# On Ubuntu:
sudo systemctl start mongod

# On Windows (Run as Admin):
net start MongoDB
4. Run the Application
Start Backend:

bash
cd backend
npm start
Start Frontend (in new terminal):

bash
cd frontend
npm start
5. Access the Application
Frontend: http://localhost:3000

Backend API: http://localhost:5000

Optional Email Setup
Add to .env for contact form emails:

env
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
