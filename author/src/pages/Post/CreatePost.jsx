import { useCreatePost } from "../../hooks/usePost";
import { useState, useRef } from "react";
import { useNavigate } from "react-router";
import { TagField } from "../../components/TagField/TagField";
import { useTagInput } from "../../components/TagField/useTagInput";
import TextEditor from "../../components/TextEditor.jsx";

export default function CreatePost() {
  const navigate = useNavigate();
  const editorRef = useRef(null);
  const { loading, error, createPost } = useCreatePost();
  const { tags, handleAddTag, handleRemoveTag } = useTagInput();
  const [postData, setPostData] = useState({
    title: "",
    description: "",
    published: false,
  });
  const [saving, setSaving] = useState(false);
  const [uploadError, setUploadError] = useState("");

  function onCancel(e) {
    e.preventDefault();
    navigate("/");
  }

  function onChange(e) {
    if (e.target.type === "checkbox") {
      setPostData({
        ...postData,
        [e.target.name]: e.target.checked,
      });
      return;
    }
    setPostData({
      ...postData,
      [e.target.name]: e.target.value,
    });
  }

  const onSubmit = async (e) => {
    e.preventDefault();
    setUploadError("");
    setSaving(true);

    await editorRef.current.uploadImages();
    const content = editorRef.current.getContent();

    if (content.includes('src="blob:') || content.includes('src="data:')) {
      setUploadError("An image didn't upload. Remove it and try again.");
      setSaving(false);
      return;
    }

    await createPost({
      ...postData,
      title: postData.title.trim() || "Untitled",
      body: content,
      tags,
    });
    navigate("/");
  };

  if (loading) return <h1>Loading...</h1>;
  if (error) return <p>{error}</p>;

  return (
    <>
      <form>
        <legend>Create Post</legend>
        <div>
          <label htmlFor="title">Title: </label>
          <input
            type="text"
            name="title"
            id="title"
            value={postData.title}
            maxLength="50"
            onInput={onChange}
          />
          <span className="character-count">
            {postData.title === ""
              ? "50 characters allowed"
              : `${postData.title.length} out of 50 characters`}
          </span>
        </div>
        <div>
          <label htmlFor="description">Description: </label>
          <textarea
            name="description"
            id="description"
            value={postData.description}
            maxLength={150}
            onInput={onChange}
          />
          <span className="character-count">
            {postData.description === ""
              ? "150 characters allowed"
              : `${postData.description.length} out of 150 characters`}
          </span>
        </div>
        <TextEditor editorRef={editorRef} />
        <TagField
          tags={tags}
          handleAddTag={handleAddTag}
          handleRemoveTag={handleRemoveTag}
        />
        <div className="checkbox">
          <input
            type="checkbox"
            name="published"
            id="published"
            checked={postData.published}
            onChange={onChange}
          />
          <label htmlFor="checkbox">Publish</label>
        </div>
        {uploadError && <p role="alert">{uploadError}</p>}
        <div className="buttons">
          <button className="cancel" onClick={onCancel}>
            Cancel
          </button>
          <button
            onClick={onSubmit}
            disabled={
              postData.published === true &&
              postData.title.trim() === "" &&
              postData.body.trim() === ""
            }
          >
            {saving ? "Saving..." : "Submit"}
          </button>
        </div>
      </form>
    </>
  );
}
