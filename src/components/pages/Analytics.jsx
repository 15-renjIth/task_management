import { Clock3, Zap, CircleCheck, Activity, Download } from 'lucide-react';
import { useTasks } from '../../context/taskContext.js';
import { PageHead, Stat } from '../common/UiElements.jsx';

export default function Analytics() {
  const { tasks, period, setPeriod } = useTasks();
  const done = tasks.filter((t) => t.status === 'Completed').length;

  return (
    <div className="content">
      <PageHead
        eyebrow="INSIGHTS & REPORTS"
        title="Analytics"
        subtitle="Understand your team's progress and keep work moving."
      >
        <button className="secondary-btn" onClick={() => alert('Report export is coming soon')}>
          <Download size={16} /> Export report
        </button>
      </PageHead>

      <div className="analytics-toolbar">
        <div className="view-switch">
          {['This Week', 'This Month', 'Quarter'].map((p) => (
            <button key={p} className={period === p ? 'selected' : ''} onClick={() => setPeriod(p)}>
              {p}
            </button>
          ))}
        </div>
        <span className="muted tiny">Updated just now</span>
      </div>

      <div className="stats-grid analytics-stats">
        <Stat
          title="Task completion rate"
          value={`${Math.round((done / Math.max(tasks.length, 1)) * 100)}%`}
          detail="↑ 8.4% vs last period"
          icon={CircleCheck}
          tone="green"
        />
        <Stat title="On-time delivery" value="88%" detail="30 of 35 target tasks" icon={Clock3} tone="purple" />
        <Stat title="Total focus time" value="32h 45m" detail="Across the whole team" icon={Zap} tone="orange" />
        <Stat title="Velocity lift" value="+18%" detail="Compared to sprint benchmark" icon={Activity} tone="blue" />
      </div>

      <div className="analytics-grid">
        <section className="panel chart-panel">
          <div className="section-head">
            <div>
              <h2>Task completion</h2>
              <p>Tasks completed over the selected period</p>
            </div>
            <span className="chart-legend">
              <i /> Completed
            </span>
          </div>
          <div className="chart">
            <div className="y-labels">
              <span>40</span>
              <span>30</span>
              <span>20</span>
              <span>10</span>
              <span>0</span>
            </div>
            <div className="chart-area">
              {[18, 30, 24, 42, 35, 58, 47, 70, 55, 82, 67, 94].map((h, i) => (
                <div className="bar-wrap" key={i}>
                  <div className="bar" style={{ height: `${h}%` }} title={`${h}%`} />
                  <small>{['M', 'T', 'W', 'T', 'F', 'S', 'S', 'M', 'T', 'W', 'T', 'F'][i]}</small>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="panel focus-breakdown">
          <div className="section-head">
            <div>
              <h2>Focus time</h2>
              <p>Where your team spends time</p>
            </div>
          </div>
          <div className="donut-wrap">
            <div className="donut">
              <div>
                <b>32h</b>
                <small>45m total</small>
              </div>
            </div>
          </div>
          {[
            ['Product', '42% • 13h 45m', 'purple'],
            ['Design', '35% • 11h 28m', 'blue'],
            ['Meetings', '23% • 7h 32m', 'orange'],
          ].map((x) => (
            <div className="breakdown-row" key={x[0]}>
              <i className={x[2]} />
              <span>{x[0]}</span>
              <b>{x[1]}</b>
            </div>
          ))}
        </section>
      </div>

      <section className="panel sprint-panel">
        <div className="section-head">
          <div>
            <h2>Sprint performance</h2>
            <p>Core Product Squad · Sprint 4.2</p>
          </div>
          <span className="positive">↑ 18% this sprint</span>
        </div>
        <div className="sprint-metrics">
          <div>
            <small>Planned tasks</small>
            <b>35</b>
          </div>
          <div>
            <small>Completed</small>
            <b>{done + 23}</b>
          </div>
          <div>
            <small>In progress</small>
            <b>{tasks.filter((t) => t.status === 'In Progress').length + 4}</b>
          </div>
          <div>
            <small>Team velocity</small>
            <b>42 pts</b>
          </div>
        </div>
      </section>
    </div>
  );
}
