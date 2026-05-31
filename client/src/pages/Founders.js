import React from 'react';

/* ── ORIGINAL TREE DATA STRUCTURE ── */
const TREE = {
  id: 'sarthak',
  name: 'Sarthak',
  role: 'website hoster and maker',
  photo: '🌳',
  bio: '',
  children: [
    {
      id: 'priya',
      name: 'Reema Senwal',
      role: 'Team Member',
      photo: '🏔️',
      bio: '',
      children: [
        {
          id: 'rahul',
          name: 'Uttam',
          role: 'Team Member',
          photo: '🍃',
          bio: '',
          children: [],
        },
        {
          id: 'nisha',
          name: 'Nisha Patel',
          role: 'Team Member',
          photo: '🌱',
          bio: '',
          children: [],
        },
      ],
    },
    {
      id: 'dev',
      name: 'Richa Mahendru',
      role: 'Team Member',
      photo: '🌿',
      bio: '',
      children: [
        {
          id: 'ayesha',
          name: 'Siddharth Gupta',
          role: 'Team member',
          photo: '💧',
          bio: '.',
          children: [],
        },
        {
          id: 'arjun',
          name: 'Urmi',
          role: 'Team Member',
          photo: '🦋',
          bio: '',
          children: [],
        },
      ],
    },
  ],
};

/* ── SINGLE CARD COMPONENT ── */
function MemberCard({ node, isLeader = false }) {
  return (
    <div className={`team-grid-card ${isLeader ? 'sarthak-special-card' : ''}`}>
      <div className="team-avatar">{node.photo}</div>
      <div className="team-card-name">{node.name}</div>
      <div className="team-card-role">{node.role}</div>
      {node.bio && <div className="team-card-bio">{node.bio}</div>}
    </div>
  );
}

/* ── RECURSIVE NODE MAPPING (All old chart lines completely removed) ── */
function TreeNode({ node, isRoot }) {
  const hasChildren = node.children && node.children.length > 0;

  if (isRoot) {
    return (
      <div className="team-form-grid-layout">
        {/* Render standard team branch members first */}
        {hasChildren && node.children.map(child => (
          <TreeNode key={child.id} node={child} isRoot={false} />
        ))}
        
        {/* Sarthak separate block sitting at the absolute bottom */}
        <div className="sarthak-bottom-row-span">
          <h3 className="leader-heading">Project Architect</h3>
          <MemberCard node={node} isLeader={true} />
        </div>
      </div>
    );
  }

  return (
    <>
      <MemberCard node={node} />
      {hasChildren && node.children.map(child => (
        <TreeNode key={child.id} node={child} isRoot={false} />
      ))}
    </>
  );
}

/* ── MAIN TEAM COMPONENT WITH BUNDLED STYLES ── */
function Team() {
  return (
    <div className="founders">
      {/* Dynamic CSS Injector Block */}
      <style>{`
        .founders {
          max-width: 900px;
          margin: 0 auto;
          padding: 2rem 1rem;
          color: #ffffff;
          font-family: system-ui, -apple-system, sans-serif;
        }

        .section-tag {
          color: #2ecc71;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-bottom: 0.5rem;
          text-align: center;
        }

        .section-title {
          font-size: 2.5rem;
          font-weight: 700;
          text-align: center;
          margin-bottom: 1rem;
        }

        .section-sub {
          color: rgba(32, 3, 3, 0.7);
          text-align: center;
          max-width: 600px;
          margin: 0 auto 3rem auto;
          font-size: 1.1rem;
          line-height: 1.5;
        }

        /* Grid Framework Layout */
        .team-form-grid-layout {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1.5rem;
          align-items: start;
        }

        /* Card Form Styles */
        .team-grid-card {
          background: #0d2a1d; 
          border: 1px solid rgba(46, 204, 113, 0.2);
          border-radius: 16px;
          padding: 2rem;
          text-align: center;
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
          transition: all 0.3s ease;
        }

        .team-grid-card:hover {
          border-color: #2ecc71;
          transform: translateY(-2px);
        }

        .team-avatar {
          font-size: 2.5rem;
          margin-bottom: 0.75rem;
        }

        .team-card-name {
          font-size: 1.25rem;
          font-weight: 600;
          color: #fff;
          margin-bottom: 0.25rem;
        }

        .team-card-role {
          font-size: 0.9rem;
          color: #a2c4b4;
          font-weight: 500;
        }

        .team-card-bio {
          font-size: 0.85rem;
          color: rgba(255, 255, 255, 0.6);
          margin-top: 0.5rem;
        }

        /* Isolated Bottom Row Separation for Sarthak */
        .sarthak-bottom-row-span {
          grid-column: span 2;
          margin-top: 2.5rem;
          text-align: center;
        }

        .leader-heading {
          font-size: 1.4rem;
          color: #a2c4b4;
          margin-bottom: 1rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .team-grid-card.sarthak-special-card {
          max-width: 450px;
          margin: 0 auto;
          border: 2px dashed #f39c12 !important; 
          background: rgba(243, 156, 18, 0.06) !important;
        }

        .team-grid-card.sarthak-special-card .team-card-role {
          color: #f39c12;
        }

        /* Mobile View Fallback Layout */
        @media (max-width: 650px) {
          .team-form-grid-layout {
            grid-template-columns: 1fr;
          }
          .sarthak-bottom-row-span {
            grid-column: span 1;
          }
        }
      `}</style>

      {/* Intro Header Text Block */}
      <p className="section-tag reveal">Our People</p>
      <h2 className="section-title reveal">Meet the Team</h2>
      <p className="section-sub reveal">
        Every great forest starts from a single seed. Meet the people who planted ours.
      </p>

      {/* Main Content Render */}
      <div className="tree-chart-wrapper reveal">
        <TreeNode node={TREE} isRoot={true} />
      </div>
    </div>
  );
}

export default Team;