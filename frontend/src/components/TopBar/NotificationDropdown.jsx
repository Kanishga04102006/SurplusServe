import React, { useState, useEffect, useRef } from 'react';
import { FiCheck, FiCheckCircle, FiBell } from 'react-icons/fi';
import { formatDistanceToNow } from 'date-fns';
import api from '../../services/api';
import './Dropdowns.css'; // Shared CSS for dropdowns

const NotificationDropdown = ({ onClose, setUnreadCount }) => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all'); // all, unread
  const ref = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (ref.current && !ref.current.contains(event.target)) {
        onClose();
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [onClose]);

  useEffect(() => {
    fetchNotifications();
  }, [filter]);

  const fetchNotifications = async () => {
    try {
      setLoading(true);
      const [notifRes, countRes] = await Promise.all([
        api.get(`/notifications?unreadOnly=${filter === 'unread'}`),
        api.get('/notifications/unread-count')
      ]);
      setNotifications(notifRes.data.data);
      // ✅ Fixed: sendPaginated doesn't include unreadCount — fetch it from dedicated endpoint
      setUnreadCount(countRes.data.data?.unreadCount ?? 0);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const markAsRead = async (id) => {
    try {
      await api.put(`/notifications/${id}/read`);
      setNotifications(notifications.map(n => n._id === id ? { ...n, isRead: true } : n));
      setUnreadCount(prev => Math.max(0, prev - 1));
    } catch (error) {
      console.error(error);
    }
  };

  const markAllAsRead = async () => {
    try {
      await api.put('/notifications/read-all');
      setNotifications(notifications.map(n => ({ ...n, isRead: true })));
      setUnreadCount(0);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="dropdown__menu notif-dropdown" ref={ref}>
      <div className="notif-dropdown__header">
        <h3 className="notif-dropdown__title">Notifications</h3>
        <button className="btn btn-ghost btn-sm" onClick={markAllAsRead} disabled={notifications.every(n => n.isRead)}>
          <FiCheckCircle /> Mark all read
        </button>
      </div>
      
      <div className="notif-dropdown__filters">
        <button 
          className={`filter-chip ${filter === 'all' ? 'filter-chip--active' : ''}`}
          onClick={() => setFilter('all')}
        >
          All
        </button>
        <button 
          className={`filter-chip ${filter === 'unread' ? 'filter-chip--active' : ''}`}
          onClick={() => setFilter('unread')}
        >
          Unread
        </button>
      </div>

      <div className="notif-dropdown__body scroll-y">
        {loading ? (
          <div className="notif-dropdown__empty">Loading...</div>
        ) : notifications.length === 0 ? (
          <div className="notif-dropdown__empty">
            <FiBell size={24} className="text-muted" />
            <p>No notifications</p>
          </div>
        ) : (
          <ul className="notif-dropdown__list">
            {notifications.map(n => (
              <li key={n._id} className={`notif-item ${!n.isRead ? 'notif-item--unread' : ''}`}>
                <div className="notif-item__content">
                  <div className="notif-item__title">{n.title}</div>
                  <div className="notif-item__message">{n.message}</div>
                  <div className="notif-item__time">
                    {formatDistanceToNow(new Date(n.createdAt), { addSuffix: true })}
                  </div>
                </div>
                {!n.isRead && (
                  <button className="notif-item__read-btn" onClick={() => markAsRead(n._id)} title="Mark as read">
                    <FiCheck size={14} />
                  </button>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default NotificationDropdown;
