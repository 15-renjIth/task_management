import {
  ChevronDown, Plus, MoreHorizontal, CalendarDays, Check, ListFilter, Kanban, List, X,
} from 'lucide-react';
import { useTasks } from '../../context/taskContext.js';
import { PageHead, Priority } from '../common/UiElements.jsx';

export function TaskCard({ task, complete }) {
  return (
    <article className="task-card">
      <div className="task-card-top">
        <span className={`project-tag ${task.color}`}>{task.project}</span>
        <button className="icon subtle">
          <MoreHorizontal size={17} />
        </button>
      </div>
      <h3>{task.title}</h3>
      <div className="card-progress">
        <div className="progress">
          <span
            style={{
              width:
                task.status === 'Completed'
                  ? '100%'
                  : task.status === 'In Review'
                    ? '80%'
                    : task.status === 'In Progress'
                      ? '55%'
                      : '15%',
            }}
          />
        </div>
        <small>{task.subtasks}</small>
      </div>
      <div className="task-card-bottom">
        <Priority value={task.priority} />
        <span className="due-cell">
          <CalendarDays size={13} />
          {task.due}
        </span>
        <button className="avatar mini-avatar violet" title="Mark complete" onClick={() => complete(task.id)}>
          {task.status === 'Completed' ? <Check size={13} /> : task.assignee}
        </button>
      </div>
    </article>
  );
}

export default function Tasks() {
  const {
    filteredTasks: tasks,
    tasks: allTasks,
    setTasks,
    view,
    setView,
    setShowTaskModal,
    toggleComplete,
  } = useTasks();

  const columns = ['To Do', 'In Progress', 'In Review', 'Completed'];

  return (
    <div className="content">
      <PageHead
        eyebrow="WORKSPACE / TASKS"
        title="Task workspace"
        subtitle="Plan, organize, and track your team's work in one place."
      >
        <button className="secondary-btn" onClick={() => alert('Filters are coming soon')}>
          <ListFilter size={16} /> Filter
        </button>
        <button className="primary" onClick={() => setShowTaskModal(true)}>
          <Plus size={17} /> New task
        </button>
      </PageHead>

      <div className="toolbar">
        <div className="view-switch">
          <button className={view === 'Board' ? 'selected' : ''} onClick={() => setView('Board')}>
            <Kanban size={16} /> Board
          </button>
          <button className={view === 'List' ? 'selected' : ''} onClick={() => setView('List')}>
            <List size={16} /> List
          </button>
        </div>
        <div className="sprint">
          <span className="dot purple-dot" /> Sprint 4.2 <ChevronDown size={15} />
        </div>
        <span className="task-total">{tasks.length} tasks</span>
      </div>

      {view === 'Board' ? (
        <div className="kanban">
          {columns.map((col, i) => {
            const group = tasks.filter((t) => t.status === col);
            return (
              <section className="kanban-col" key={col}>
                <div className="column-head">
                  <span className={`column-dot c${i}`} />
                  <b>{col}</b>
                  <span className="column-count">{group.length}</span>
                  <button className="icon subtle" onClick={() => setShowTaskModal(true)}>
                    <Plus size={17} />
                  </button>
                  <button className="icon subtle">
                    <MoreHorizontal size={17} />
                  </button>
                </div>
                <div className="task-stack">
                  {group.map((t) => (
                    <TaskCard key={t.id} task={t} complete={toggleComplete} />
                  ))}
                </div>
                <button className="add-column-task" onClick={() => setShowTaskModal(true)}>
                  <Plus size={16} /> Add task
                </button>
              </section>
            );
          })}
        </div>
      ) : (
        <div className="panel task-table">
          <div className="table-head">
            <span>Task name</span>
            <span>Project</span>
            <span>Priority</span>
            <span>Status</span>
            <span>Due date</span>
            <span />
          </div>
          {tasks.map((t) => (
            <div className="table-row" key={t.id}>
              <div className="table-task">
                <button
                  className={`check-circle ${t.status === 'Completed' ? 'checked' : ''}`}
                  onClick={() => toggleComplete(t.id)}
                >
                  {t.status === 'Completed' ? <Check size={13} /> : null}
                </button>
                <b>{t.title}</b>
              </div>
              <span className={`project-tag ${t.color}`}>{t.project}</span>
              <Priority value={t.priority} />
              <select
                className="status-select"
                value={t.status}
                onChange={(e) =>
                  setTasks(allTasks.map((x) => (x.id === t.id ? { ...x, status: e.target.value } : x)))
                }
              >
                {columns.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
              <span className="due-cell">
                <CalendarDays size={14} />
                {t.due}
              </span>
              <button
                className="icon subtle"
                onClick={() => setTasks(allTasks.filter((x) => x.id !== t.id))}
              >
                <X size={16} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
