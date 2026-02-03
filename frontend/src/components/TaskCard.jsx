import React from 'react';

const TaskCard = ({ task, onEdit, onDelete }) => {
  const getStatusBadge = (status) => {
    const badges = {
      'todo': 'badge-todo',
      'in-progress': 'badge-in-progress',
      'completed': 'badge-completed',
    };
    return badges[status] || 'badge-todo';
  };

  const getPriorityBadge = (priority) => {
    const badges = {
      'low': 'badge-low',
      'medium': 'badge-medium',
      'high': 'badge-high',
    };
    return badges[priority] || 'badge-medium';
  };

  const formatDate = (date) => {
    if (!date) return null;
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getStatusLabel = (status) => {
    const labels = {
      'todo': 'To Do',
      'in-progress': 'In Progress',
      'completed': 'Completed',
    };
    return labels[status] || status;
  };

  return (
    <div className="card p-6 card-hover animate-scale-in">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-slate-900 mb-2 line-clamp-2">
            {task.title}
          </h3>
          <div className="flex items-center space-x-2">
            <span className={`badge ${getStatusBadge(task.status)}`}>
              {getStatusLabel(task.status)}
            </span>
            <span className={`badge ${getPriorityBadge(task.priority)}`}>
              {task.priority}
            </span>
          </div>
        </div>
      </div>

      {/* Description */}
      {task.description && (
        <p className="text-slate-600 text-sm mb-4 line-clamp-3">
          {task.description}
        </p>
      )}

      {/* Due Date */}
      {task.dueDate && (
        <div className="flex items-center space-x-2 text-sm text-slate-500 mb-4">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <span>Due {formatDate(task.dueDate)}</span>
        </div>
      )}

      {/* Actions */}
      <div className="flex items-center space-x-2 pt-4 border-t border-slate-100">
        <button
          onClick={() => onEdit(task)}
          className="flex-1 btn btn-secondary text-sm py-2"
        >
          <svg className="w-4 h-4 inline-block mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
          </svg>
          Edit
        </button>
        <button
          onClick={() => onDelete(task._id)}
          className="btn btn-ghost text-sm py-2 text-red-600 hover:bg-red-50"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default TaskCard;