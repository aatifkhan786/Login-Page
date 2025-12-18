// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/login';
import Signup from './pages/Signup';
import HomePage from './components/HomePage';

const isAuthenticated = () => {
    return !!localStorage.getItem('userToken');
};

const ProtectedRoute = ({ children }) => {
    return isAuthenticated() ? children : <Navigate to="/login" replace />;
};

function App() {
    return (
        <Router>
            <Routes>

                {/* Public */}
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />

                {/* Protected */}
                <Route
                    path="/home"
                    element={
                        <ProtectedRoute>
                            <HomePage />
                        </ProtectedRoute>
                    }
                />

                {/* Default */}
                <Route
                    path="/"
                    element={
                        isAuthenticated()
                            ? <Navigate to="/home" replace />
                            : <Navigate to="/signup" replace />
                    }
                />

            </Routes>
        </Router>
    );
}

export default App;
