export default function SidebarHeader({ canCreateChat, onCreateChat }) {
  return (
    <div className="sidebar-header">
      <h1 className="sidebar-title">DesignAgentApp</h1>
      <button className="primary-button" disabled={!canCreateChat} onClick={onCreateChat} type="button">
        New Chat
      </button>
    </div>
  );
}
