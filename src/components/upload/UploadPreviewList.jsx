import UploadPreviewItem from './UploadPreviewItem';

export default function UploadPreviewList({ files, onRemoveFile }) {
    if (!files.length) return null;

    return (
        <div className="upload-preview-list">
            {files.map((file, index) => (
                <UploadPreviewItem
                key={`${file.name}-${index}`}
                file={file}
                onRemove={() => onRemoveFile(index)}
                />
            ))}
        </div>
    );
}
