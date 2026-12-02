"use client";

import { useEffect } from "react";
import { EditorContent, useEditor, useEditorState } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { Bold, Heading2, Heading3, Italic, List, ListOrdered, Quote, Redo2, Undo2 } from "lucide-react";

const toolbarButton = "grid size-9 cursor-pointer place-items-center border border-transparent text-carbon/70 transition-colors hover:border-carbon/15 hover:bg-paper disabled:cursor-not-allowed disabled:opacity-40";

export function RichTextEditor({ label = "Description", value, onChange, disabled = false }: {
  label?: string; value: string; onChange: (html: string) => void; disabled?: boolean;
}) {
  const editor = useEditor({
    extensions: [StarterKit.configure({ code: false, codeBlock: false, heading: { levels: [2, 3] } })],
    content: value || "<p></p>",
    immediatelyRender: false,
    editable: !disabled,
    editorProps: { attributes: { "aria-label": label, "aria-multiline": "true", class: "min-h-40 px-3 py-3 text-sm leading-6 outline-none" } },
    onUpdate: ({ editor: current }) => onChange(current.getHTML()),
  });

  useEffect(() => {
    if (editor && editor.getHTML() !== (value || "<p></p>")) editor.commands.setContent(value || "<p></p>", { emitUpdate: false });
  }, [editor, value]);
  useEffect(() => { editor?.setEditable(!disabled); }, [disabled, editor]);
  const toolbarState = useEditorState({ editor, selector: ({ editor: current }) => current ? ({ bold: current.isActive("bold"), italic: current.isActive("italic"), heading2: current.isActive("heading", { level: 2 }), heading3: current.isActive("heading", { level: 3 }), bulletList: current.isActive("bulletList"), orderedList: current.isActive("orderedList"), blockquote: current.isActive("blockquote") }) : null });

  if (!editor) return <div aria-busy="true" className="min-h-48 border border-graphite/20 bg-white"/>;
  const buttons = [
    { label: "Bold", icon: <Bold className="size-4"/>, active: toolbarState?.bold, run: () => editor.chain().focus().toggleBold().run() },
    { label: "Italic", icon: <Italic className="size-4"/>, active: toolbarState?.italic, run: () => editor.chain().focus().toggleItalic().run() },
    { label: "Heading 2", icon: <Heading2 className="size-4"/>, active: toolbarState?.heading2, run: () => editor.chain().focus().toggleHeading({ level: 2 }).run() },
    { label: "Heading 3", icon: <Heading3 className="size-4"/>, active: toolbarState?.heading3, run: () => editor.chain().focus().toggleHeading({ level: 3 }).run() },
    { label: "Bulleted list", icon: <List className="size-4"/>, active: toolbarState?.bulletList, run: () => editor.chain().focus().toggleBulletList().run() },
    { label: "Numbered list", icon: <ListOrdered className="size-4"/>, active: toolbarState?.orderedList, run: () => editor.chain().focus().toggleOrderedList().run() },
    { label: "Quote", icon: <Quote className="size-4"/>, active: toolbarState?.blockquote, run: () => editor.chain().focus().toggleBlockquote().run() },
  ];
  return <div className="space-y-1.5"><span className="block text-xs font-semibold text-carbon">{label}</span><div className="border border-graphite/20 bg-white"><div aria-label={`${label} formatting`} className="flex flex-wrap gap-1 border-b border-graphite/15 bg-canvas p-1" role="toolbar">{buttons.map((item) => <button aria-label={item.label} aria-pressed={item.active} className={`${toolbarButton} ${item.active ? "border-carbon/20 bg-white text-carbon" : ""}`} disabled={disabled} key={item.label} onClick={item.run} onMouseDown={(event) => event.preventDefault()} type="button">{item.icon}</button>)}<span className="mx-1 w-px bg-graphite/15"/><button aria-label="Undo" className={toolbarButton} disabled={disabled || !editor.can().undo()} onClick={() => editor.chain().focus().undo().run()} onMouseDown={(event) => event.preventDefault()} type="button"><Undo2 className="size-4"/></button><button aria-label="Redo" className={toolbarButton} disabled={disabled || !editor.can().redo()} onClick={() => editor.chain().focus().redo().run()} onMouseDown={(event) => event.preventDefault()} type="button"><Redo2 className="size-4"/></button></div><EditorContent editor={editor}/></div></div>;
}
