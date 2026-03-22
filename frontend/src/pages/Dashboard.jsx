import React, { useEffect, useState } from 'react';
import api from '../api/axiosConfig';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const { userRole } = useAuth();
  const [workouts, setWorkouts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchWorkouts = async () => {
    try {
      const endpoint = userRole === 'ADMIN' ? '/workouts/all' : '/workouts';
      const response = await api.get(endpoint);
      setWorkouts(response.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWorkouts();
  }, [userRole]);

  return (
    <div className="animate-fade-in">
      <div className="dashboard-header">
        <div>
          <h1 style={{ color: 'var(--primary)', marginBottom: '0.2rem' }}>
            {userRole === 'ADMIN' ? 'Platform Administration' : 'My Dashboard'}
          </h1>
          <p className="form-label">Welcome to your fitness hub. Stay consistent!</p>
        </div>
        <button className="btn btn-primary" style={{ backgroundColor: 'var(--secondary)' }}>
          + Log Workout
        </button>
      </div>

      <div className="card-grid">
        <div className="glass-panel">
          <h3 style={{ color: 'var(--text-muted)' }}>Total Workouts</h3>
          <p style={{ fontSize: '2.5rem', fontWeight: '800', color: 'var(--text-main)' }}>
            {workouts?.length || 0}
          </p>
        </div>
        
        <div className="glass-panel">
          <h3 style={{ color: 'var(--text-muted)' }}>Calories Burned</h3>
          <p style={{ fontSize: '2.5rem', fontWeight: '800', color: 'var(--secondary)' }}>
            {workouts.reduce((acc, curr) => acc + (curr.caloriesBurned || 0), 0)} kcal
          </p>
        </div>
        
        <div className="glass-panel">
          <h3 style={{ color: 'var(--text-muted)' }}>Active Status</h3>
          <p style={{ fontSize: '2.5rem', fontWeight: '800', color: '#3b82f6' }}>
            On Track
          </p>
        </div>
      </div>

      <h3 style={{ marginTop: '3rem', marginBottom: '1rem' }}>Recent Log</h3>
      {loading ? (
        <p>Loading activity...</p>
      ) : workouts.length === 0 ? (
        <div className="glass-panel" style={{ textAlign: 'center', padding: '3rem 1rem' }}>
          <p className="form-label">No workouts logged yet. Time to get moving!</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gap: '1rem' }}>
          {workouts.map((w) => (
            <div key={w.id} className="glass-panel" style={{ padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h4 style={{ margin: 0, color: 'var(--primary)' }}>{w.title}</h4>
                <p className="form-label" style={{ marginTop: '0.2rem' }}>{w.type} • {w.durationMinutes} mins</p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <p style={{ fontWeight: 'bold', color: 'var(--secondary)', margin: 0 }}>{w.caloriesBurned} kcal</p>
                <p className="form-label" style={{ fontSize: '0.8rem', marginTop: '0.2rem' }}>
                  {new Date(w.date).toLocaleDateString()}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
