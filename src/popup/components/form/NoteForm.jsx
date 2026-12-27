import { useContext, useRef } from "preact/hooks";
import { publishContext } from "../../context/publishContext";
import { draftContext } from "../../context/draftContext";
import { settingsContext } from "../../context/settingsContext";
import QuickReplies from "./QuickReplies";
import SyndicateInputs from "./SyndicateInputs";
import ChannelInputs from "./ChannelInputs";
import Message from "../Message";

export default function NoteForm() {
  const publish = useContext(publishContext);
  const draft = useContext(draftContext);
  const settings = useContext(settingsContext);
  const content = useRef(null);
  const onClear = () => {
    if (confirm("Are you sure you want to clear the draft?")) {
      draft.clear();
    }
  };

  const isLoading = publish.isSending.value;
  return (
    <form
      className="container"
      onSubmit={(e) => {
        e.preventDefault();
        publish.send();
        return false;
      }}
    >
      <div className="container--scrollable">
        {publish.includeTitle.value ? (
          <div>
            <label htmlFor="input-title">Title</label>
            <input
              id="input-title"
              type="text"
              name="title"
              value={draft.title}
              onInput={(e) => (draft.title.value = e.currentTarget.value)}
              disabled={isLoading}
            />
          </div>
        ) : null}
        <div>
          <label htmlFor="input-content">Content</label>
          <textarea
            id="input-content"
            value={draft.content}
            onInput={(e) => (draft.content.value = e.currentTarget.value)}
            onBlur={(e) => (draft.content.value = e.currentTarget.value)}
            rows={4}
            disabled={isLoading}
            ref={content}
          />
          <div className="input-extra">{draft.content.value?.length}</div>
          <QuickReplies />
        </div>
        <div>
          <label htmlFor="input-tags">Tags (comma separated)</label>
          <input
            id="input-tags"
            type="text"
            placeholder="e.g. web, personal"
            value={draft.tags}
            onChange={(e) => (draft.tags.value = e.currentTarget.value)}
            disabled={isLoading}
          />
        </div>
        <div>
          <label htmlFor="input-slug">Slug</label>
          <input
            id="input-slug"
            type="text"
            name="mp-slug"
            placeholder="e.g. post-title"
            value={draft.slug}
            onInput={(e) => draft.setSlug(e.currentTarget.value)}
            disabled={isLoading}
          />
        </div>
        <SyndicateInputs
          options={settings.syndicateOptions.value}
          selected={draft.syndicateTo.value}
          onUpdate={(updatedList) => (draft.syndicateTo.value = updatedList)}
          isDisabled={isLoading}
        />
        <ChannelInputs
          options={settings.channelOptions.value}
          selected={draft.channels.value}
          onUpdate={(updatedList) => (draft.channels.value = updatedList)}
          isDisabled={isLoading}
        />
        {publish.flashMessage.value ? (
          <Message message={publish.flashMessage.value} />
        ) : null}
      </div>
      <section className="action-buttons">
        <button
          type="submit"
          disabled={isLoading || !draft.content}
          className={isLoading ? "button is-loading" : "button"}
        >
          Post
        </button>
        <button
          type="button"
          onClick={onClear}
          disabled={isLoading || !draft.content}
          className={"button button-outline" + (isLoading ? " is-loading" : "")}
        >
          Clear
        </button>
      </section>
    </form>
  );
}
