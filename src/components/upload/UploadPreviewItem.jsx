export default function UploadPreviewItem({ file, onRemove }) {
    return (
        <div className="upload-preview-item">
        <span>{file.name}</span>
        <button type="button" onClick={onRemove}>×</button>
        </div>
    );
}
