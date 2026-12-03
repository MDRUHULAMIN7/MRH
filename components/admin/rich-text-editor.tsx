"use client";

import { useEffect } from "react";
import { EditorContent, useEditor, useEditorState } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Link from "@tiptap/extension-link";
import Underline from "@tiptap/extension-underline";
import { Bold, Heading2, Heading3, Italic, Link as LinkIcon, List, ListOrdered, Minus, Quote, Redo2, Strikethrough, Underline as UnderlineIcon, Undo2, Unlink } from "lucide-react";

const toolbarButton = "grid size-9 cursor-pointer place-items-center border border-transparent text-carbon/70 transition-colors hover:border-carbon/15 hover:bg-surface disabled:cursor-not-allowed disabled:opacity-40";

export function RichTextEditor({ label = "Description", value, onChange, disabled = false }: {
  label?: string; value: string; onChange: (html: string) => void; disabled?: boolean;
}) {
  const editor = useEditor({
    extensions: [
      StarterKit.configure({ code: false, codeBlock: false, heading: { levels: [2, 3] } }),
      Underline,
      Link.configure({ openOnClick: false, autolink: true, linkOnPaste: true }),
    ],
    content: value || "<p></p>",
    immediatelyRender: false,
    editable: !disabled,
    editorProps: { attributes: { "aria-label": label, "aria-multiline": "true", class: "min-h-48 px-4 py-3 text-base leading-7 outline-none focus-visible:outline-none" } },
    onUpdate: ({ editor: current }) => onChange(current.getHTML()),
  });

  useEffect(() => {
    if (editor && editor.getHTML() !== (value || "<p></p>")) editor.commands.setContent(value || "<p></p>", { emitUpdate: false });
  }, [editor, value]);
  useEffect(() => { editor?.setEditable(!disabled); }, [disabled, editor]);
  const toolbarState = useEditorState({ editor, selector: ({ editor: current }) => current ? ({
    bold: current.isActive("bold"), italic: current.isActive("italic"), underline: current.isActive("underline"), strike: current.isActive("strike"),
    heading2: current.isActive("heading", { level: 2 }), heading3: current.isActive("heading", { level: 3 }), bulletList: current.isActive("bulletList"),
    orderedList: current.isActive("orderedList"), blockquote: current.isActive("blockquote"), link: current.isActive("link"),
    canUndo: current.can().undo(), canRedo: current.can().redo(),
  }) : null });

  if (!editor) return <div aria-busy="true" className="min-h-56 border border-graphite/20 bg-surface"/>;

  const addLink = () => {
    const previous = editor.getAttributes("link").href as string | undefined;
    const href = window.prompt("Enter a web or email link", previous || "https://");
    if (href === null) return;
    const safeHref = href.trim();
    if (!/^(https?:\/\/|mailto:)/i.test(safeHref)) return;
    editor.chain().focus().extendMarkRange("link").setLink({ href: safeHref }).run();
  };

  const buttons = [
    { label: "Bold", icon: <Bold className="size-4"/>, active: toolbarState?.bold, run: () => editor.chain().focus().toggleBold().run() },
    { label: "Italic", icon: <Italic className="size-4"/>, active: toolbarState?.italic, run: () => editor.chain().focus().toggleItalic().run() },
    { label: "Underline", icon: <UnderlineIcon className="size-4"/>, active: toolbarState?.underline, run: () => editor.chain().focus().toggleUnderline().run() },
    { label: "Strikethrough", icon: <Strikethrough className="size-4"/>, active: toolbarState?.strike, run: () => editor.chain().focus().toggleStrike().run() },
    { label: "Heading 2", icon: <Heading2 className="size-4"/>, active: toolbarState?.heading2, run: () => editor.chain().focus().toggleHeading({ level: 2 }).run() },
    { label: "Heading 3", icon: <Heading3 className="size-4"/>, active: toolbarState?.heading3, run: () => editor.chain().focus().toggleHeading({ level: 3 }).run() },
    { label: "Bulleted list", icon: <List className="size-4"/>, active: toolbarState?.bulletList, run: () => editor.chain().focus().toggleBulletList().run() },
    { label: "Numbered list", icon: <ListOrdered className="size-4"/>, active: toolbarState?.orderedList, run: () => editor.chain().focus().toggleOrderedList().run() },
    { label: "Quote", icon: <Quote className="size-4"/>, active: toolbarState?.blockquote, run: () => editor.chain().focus().toggleBlockquote().run() },
    { label: "Insert link", icon: <LinkIcon className="size-4"/>, active: toolbarState?.link, run: addLink },
    { label: "Remove link", icon: <Unlink className="size-4"/>, active: false, run: () => editor.chain().focus().unsetLink().run() },
    { label: "Horizontal divider", icon: <Minus className="size-4"/>, active: false, run: () => editor.chain().focus().setHorizontalRule().run() },
  ];

  return <div className="rich-text-editor space-y-1.5"><span className="block text-xs font-semibold text-carbon">{label}</span><div className="overflow-hidden border border-graphite/20 bg-surface"><div aria-label={`${label} formatting`} className="flex flex-wrap gap-1 border-b border-graphite/15 bg-canvas p-1.5" role="toolbar">{buttons.map((item) => <button aria-label={item.label} aria-pressed={item.active} className={`${toolbarButton} ${item.active ? "border-carbon/20 bg-surface text-carbon" : ""}`} disabled={disabled || (item.label === "Remove link" && !toolbarState?.link)} key={item.label} onClick={item.run} onMouseDown={(event) => event.preventDefault()} title={item.label} type="button">{item.icon}</button>)}<span aria-hidden="true" className="mx-1 w-px bg-brand-deep/15"/><button aria-label="Undo" className={toolbarButton} disabled={disabled || !toolbarState?.canUndo} onClick={() => editor.chain().focus().undo().run()} onMouseDown={(event) => event.preventDefault()} title="Undo" type="button"><Undo2 className="size-4"/></button><button aria-label="Redo" className={toolbarButton} disabled={disabled || !toolbarState?.canRedo} onClick={() => editor.chain().focus().redo().run()} onMouseDown={(event) => event.preventDefault()} title="Redo" type="button"><Redo2 className="size-4"/></button></div><EditorContent editor={editor}/></div></div>;
}
