import { Editor } from "@tinymce/tinymce-react";
const API_KEY = import.meta.env.VITE_TINYMCE_API_KEY;

export default function TextEditor({ initialValue = "", editorRef }) {
  return (
    <Editor
      apiKey={API_KEY}
      onInit={(_evt, editor) => (editorRef.current = editor)}
      initialValue={initialValue}
      init={{
        height: 300,
        menubar: false,
        plugins: "lists link image codesample code autolink",
        toolbar:
          "undo redo | blocks | bold italic underline strikethrough | blockquote codesample | bullist numlist | link image | removeformat | code",
      }}
    />
  );
}
