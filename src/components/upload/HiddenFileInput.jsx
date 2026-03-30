export default function HiddenFileInput({ onFilesSelected }) {
    function handleChange(event) {
        onFilesSelected(event.target.files);
        event.target.value = '';
    }

    return (
        <input
            type="file"
            hidden
            multiple
            accept="image/*,.pdf,.txt,.csv,.doc,.docx"
            onChange={handleChange}
        />
    );
}
