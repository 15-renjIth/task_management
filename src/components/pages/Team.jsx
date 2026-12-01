import { Users, Plus, MoreHorizontal, LockKeyhole, UserRoundPlus, ChevronRight } from 'lucide-react';
import { people } from '../../data.js';
import { useTasks } from '../../context/taskContext.js';
import { PageHead } from '../common/UiElements.jsx';

export default function Team() {
  const { setShowInviteModal } = useTasks();

  return (
    <div className="content">
      <PageHead
        eyebrow="PEOPLE & PERMISSIONS"
        title="Team workspace"
        subtitle="Bring your team together and manage workspace access."
      >
        <button className="primary" onClick={() => setShowInviteModal(true)}>
          <UserRoundPlus size={17} /> Invite teammate
        </button>
      </PageHead>

      <div className="team-summary">
        <div>
          <span className="team-icon">
            <Users size={20} />
          </span>
          <div>
            <b>Core Product Squad</b>
            <p>6 active collaborators · 22 sprint tasks</p>
          </div>
        </div>
        <span className="team-active">
          <i /> Team active
        </span>
      </div>

      <section className="panel team-panel">
        <div className="section-head">
          <div>
            <h2>
              Team members <span className="count-pill">4</span>
            </h2>
            <p>People with access to this workspace</p>
          </div>
          <button className="secondary-btn" onClick={() => setShowInviteModal(true)}>
            <Plus size={16} /> Add member
          </button>
        </div>

        <div className="team-table-head">
          <span>Member</span>
          <span>Role</span>
          <span>Active tasks</span>
          <span>Status</span>
          <span />
        </div>

        {people.map((p, i) => (
          <div className="member-row" key={p[1]}>
            <div className="member-info">
              <div className={`avatar ${p[4]}`}>{p[0]}</div>
              <div>
                <b>{p[1]}</b>
                <small>{p[3]}</small>
              </div>
            </div>
            <span className={`role ${p[2].toLowerCase()}`}>{p[2]}</span>
            <span className="active-task-count">{[5, 7, 4, 6][i]} tasks</span>
            <span className="member-status">
              <i /> Active
            </span>
            <button
              className="icon subtle"
              onClick={() => alert(`${p[1]} · ${p[2]} role. Role editing can be connected to your backend.`)}
            >
              <MoreHorizontal />
            </button>
          </div>
        ))}
      </section>

      <div className="permissions-card">
        <div className="permissions-icon">
          <LockKeyhole size={20} />
        </div>
        <div>
          <b>Squad permissions &amp; roles</b>
          <p>Manage what each collaborator can view and edit.</p>
        </div>
        <button className="secondary-btn" onClick={() => alert('Permission settings coming soon')}>
          Manage <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
}
