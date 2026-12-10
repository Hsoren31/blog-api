import { Editor } from "@tinymce/tinymce-react";
const API_KEY = import.meta.env.VITE_TINYMCE_API_KEY;
const API_URL = import.meta.env.VITE_API_URL;

export default function TextEditor({ editorRef }) {
  const token = localStorage.getItem("token");

  async function handleImageUpload(blobInfo) {
    const formData = new FormData();
    formData.append("file", blobInfo.blob(), blobInfo.filename());

    const res = await fetch(`${API_URL}/posts/images`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    });
    if (!res.ok) throw new Error("Image upload failed");

    const { location } = await res.json();
    return location;
  }

  return (
    <Editor
      apiKey={API_KEY}
      onInit={(_evt, editor) => (editorRef.current = editor)}
      init={{
        height: 300,
        menubar: false,
        plugins: "lists link image codesample code autolink",
        toolbar:
          "undo redo | blocks | bold italic underline strikethrough | blockquote codesample | bullist numlist | link image | removeformat | code",
        images_upload_handler: handleImageUpload,
        placeholder: "Start typing here...",
      }}
    />
  );
}
