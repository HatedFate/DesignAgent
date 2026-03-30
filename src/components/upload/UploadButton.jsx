import HiddenFileInput from './HiddenFileInput';

export default function UploadButton({ onFilesSelected }) {
    return (
        <label className="upload-button"> +
        <HiddenFileInput onFilesSelected={onFilesSelected} />
        </label>
    );
}