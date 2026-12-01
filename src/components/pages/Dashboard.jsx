import { useNavigate } from 'react-router-dom';
import {
  CheckSquare, Clock3, Check, ArrowUpRight, ListFilter, Plus, MoreHorizontal,
  CalendarDays, Flag, Zap, CircleCheck, Activity, Download, MessageCircle, ChevronRight,
} from 'lucide-react';
import { useTasks } from '../../context/taskContext.js';
import { PageHead, Priority, Stat } from '../common/UiElements.jsx';

export default function Dashboard() {
  const navigate = useNavigate();
  const { tasks, setShowTaskModal, toggleComplete } = useTasks();

  const done = tasks.filter((t) => t.status === 'Completed').length;
  const pending = tasks.length - done;

  return (
    <div className="content">
      <div className="welcome-line">
        <span>Thursday, October 24</span>
        <span className="productivity">
          <Zap size={15} /> Productivity: Peak <b>+14%</b>
        </span>
      </div>

      <PageHead
        eyebrow="YOUR OVERVIEW"
        title={
          <>
            Good morning, Alex <span className="wave">👋</span>
          </>
        }
        subtitle="You have 4 priority deadlines lined up today."
      >
        <button className="secondary-btn" onClick={() => navigate('/tasks')}>
          <ListFilter size={16} /> View tasks
        </button>
        <button className="primary" onClick={() => setShowTaskModal(true)}>
          <Plus size={17} /> New task
        </button>
      </PageHead>

      <div className="stats-grid">
        <Stat title="Total tasks" value={tasks.length} detail="+12% from last week" icon={CheckSquare} tone="purple" />
        <Stat
          title="Completed"
          value={done}
          detail={`${Math.round((done / Math.max(tasks.length, 1)) * 100)}% completion rate`}
          icon={CircleCheck}
          tone="green"
        />
        <Stat title="Pending tasks" value={pending} detail="Across all projects" icon={Clock3} tone="orange" />
        <Stat title="Focus score" value="86%" detail="↑ 8% this week" icon={Zap} tone="blue" />
      </div>

      <div className="dashboard-grid">
        <section className="panel focus-panel">
          <div className="section-head">
            <div>
              <h2>
                Today&apos;s focus <span className="count-pill">{Math.min(4, pending)}</span>
              </h2>
              <p>Keep your momentum going.</p>
            </div>
            <button className="text-button" onClick={() => navigate('/tasks')}>
              View all <ArrowUpRight size={15} />
            </button>
          </div>
          <div className="focus-list">
            {tasks
              .filter((t) => t.status !== 'Completed')
              .slice(0, 4)
              .map((t) => (
                <div className="focus-task" key={t.id}>
                  <button className="check-circle" onClick={() => toggleComplete(t.id)}>
                    <Check size={13} />
                  </button>
                  <div className="task-main">
                    <b>{t.title}</b>
                    <small>
                      <span className={`project-tag ${t.color}`}>#{t.project}</span>
                      <span>
                        <CalendarDays size={13} /> {t.due}
                      </span>
                    </small>
                  </div>
                  <Priority value={t.priority} />
                  <button className="icon subtle" onClick={() => navigate('/tasks')}>
                    <ChevronRight size={17} />
                  </button>
                </div>
              ))}
          </div>
        </section>

        <section className="panel milestone">
          <div className="section-head">
            <div>
              <h2>Weekly milestone</h2>
              <p>Your team&apos;s progress this week</p>
            </div>
            <div className="milestone-icon">
              <Flag size={19} />
            </div>
          </div>
          <div className="milestone-number">
            78% <span>complete</span>
          </div>
          <div className="progress">
            <span style={{ width: '78%' }} />
          </div>
          <div className="milestone-foot">
            <span>
              <b>{done + 15}</b> tasks completed
            </span>
            <span>
              <b>6</b> tasks remaining
            </span>
          </div>
          <div className="milestone-target">
            <div className="target-icon">
              <Activity size={17} />
            </div>
            <div>
              <b>Target: 28 deliverables</b>
              <small>You&apos;re right on track this week.</small>
            </div>
          </div>
        </section>
      </div>

      <div className="bottom-grid">
        <section className="panel">
          <div className="section-head">
            <div>
              <h2>Recent activity</h2>
              <p>Latest updates from your workspace</p>
            </div>
            <button className="icon subtle" onClick={() => alert('Activity history coming soon')}>
              <MoreHorizontal />
            </button>
          </div>
          {[
            ['ER', 'Elena', 'updated the task', 'Mobile Launch', '12 mins ago', 'peach'],
            ['DC', 'Marcus', 'uploaded new', 'Wireframes', '48 mins ago', 'blue'],
            ['SJ', 'Sarah', 'commented on', '“Tokens look sharp!”', '2 hours ago', 'green'],
          ].map((a, i) => (
            <div className="activity-row" key={i}>
              <div className={`avatar ${a[5]}`}>{a[0]}</div>
              <div>
                <b>{a[1]}</b> {a[2]} <strong>{a[3]}</strong>
                <small>{a[4]}</small>
              </div>
              <span className="activity-symbol">
                {i === 1 ? <Download size={16} /> : i === 2 ? <MessageCircle size={16} /> : <Check size={16} />}
              </span>
            </div>
          ))}
        </section>

        <section className="panel tip-panel">
          <div className="tip-art">
            <Zap size={26} />
          </div>
          <div>
            <div className="eyebrow">FOCUS TIP</div>
            <h2>Make space for deep work</h2>
            <p>Block 25 minutes for your most important task. Small focused sessions add up.</p>
            <button className="text-button" onClick={() => navigate('/analytics')}>
              View your insights <ArrowUpRight size={15} />
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
