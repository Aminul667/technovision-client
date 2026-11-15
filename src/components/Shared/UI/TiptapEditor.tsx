"use client";

import { useEditor, EditorContent, type Editor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import TextAlign from "@tiptap/extension-text-align";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import {
  Bold,
  Italic,
  Heading1,
  Heading2,
  Heading3,
  List,
  ListOrdered,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
  Link as LinkIcon,
  Trash2,
} from "lucide-react";
import {
  Control,
  Controller,
  FieldErrors,
  FieldValues,
  Path,
} from "react-hook-form";
import { useEffect, useState } from "react";

type TiptapEditorProps<T extends FieldValues> = {
  name: Path<T>;
  control: Control<T>;
  label?: string;
  errors?: FieldErrors<T>;
  containerClass?: string;
  labelClass?: string;
};

type ToolbarAction = {
  label: string;
  icon: React.ReactNode;
  isActive: (editor: Editor) => boolean;
  run: (editor: Editor) => void;
  group: number;
};

const TOOLBAR_ACTIONS: ToolbarAction[] = [
  {
    label: "Bold",
    icon: <Bold />,
    isActive: (e) => e.isActive("bold"),
    run: (e) => e.chain().focus().toggleBold().run(),
    group: 0,
  },
  {
    label: "Italic",
    icon: <Italic />,
    isActive: (e) => e.isActive("italic"),
    run: (e) => e.chain().focus().toggleItalic().run(),
    group: 0,
  },
  {
    label: "Heading 1",
    icon: <Heading1 />,
    isActive: (e) => e.isActive("heading", { level: 1 }),
    run: (e) => e.chain().focus().toggleHeading({ level: 1 }).run(),
    group: 1,
  },
  {
    label: "Heading 2",
    icon: <Heading2 />,
    isActive: (e) => e.isActive("heading", { level: 2 }),
    run: (e) => e.chain().focus().toggleHeading({ level: 2 }).run(),
    group: 1,
  },
  {
    label: "Heading 3",
    icon: <Heading3 />,
    isActive: (e) => e.isActive("heading", { level: 3 }),
    run: (e) => e.chain().focus().toggleHeading({ level: 3 }).run(),
    group: 1,
  },
  {
    label: "Bullet list",
    icon: <List />,
    isActive: (e) => e.isActive("bulletList"),
    run: (e) => e.chain().focus().toggleBulletList().run(),
    group: 2,
  },
  {
    label: "Ordered list",
    icon: <ListOrdered />,
    isActive: (e) => e.isActive("orderedList"),
    run: (e) => e.chain().focus().toggleOrderedList().run(),
    group: 2,
  },
  {
    label: "Align left",
    icon: <AlignLeft />,
    isActive: (e) => e.isActive({ textAlign: "left" }),
    run: (e) => e.chain().focus().setTextAlign("left").run(),
    group: 3,
  },
  {
    label: "Align center",
    icon: <AlignCenter />,
    isActive: (e) => e.isActive({ textAlign: "center" }),
    run: (e) => e.chain().focus().setTextAlign("center").run(),
    group: 3,
  },
  {
    label: "Align right",
    icon: <AlignRight />,
    isActive: (e) => e.isActive({ textAlign: "right" }),
    run: (e) => e.chain().focus().setTextAlign("right").run(),
    group: 3,
  },
  {
    label: "Justify",
    icon: <AlignJustify />,
    isActive: (e) => e.isActive({ textAlign: "justify" }),
    run: (e) => e.chain().focus().setTextAlign("justify").run(),
    group: 3,
  },
];

function toolbarButtonClass(isActive: boolean) {
  return cn(
    "text-muted-foreground",
    isActive && "bg-accent text-accent-foreground",
  );
}

function LinkButton({ editor }: { editor: Editor }) {
  const [open, setOpen] = useState(false);
  const [url, setUrl] = useState("");
  const isActive = editor.isActive("link");
  // Nothing to link to: empty selection and cursor not inside a link.
  const isDisabled = editor.state.selection.empty && !isActive;

  const handleOpenChange = (next: boolean) => {
    if (next) {
      setUrl((editor.getAttributes("link").href as string | undefined) ?? "");
    }
    setOpen(next);
  };

  const applyLink = () => {
    const href = url.trim();
    const chain = editor.chain().focus().extendMarkRange("link");
    if (!href) {
      chain.unsetLink().run();
    } else {
      const normalized = /^(https?:\/\/|mailto:|tel:|\/)/i.test(href)
        ? href
        : `https://${href}`;
      chain.setLink({ href: normalized }).run();
    }
    setOpen(false);
  };

  const removeLink = () => {
    editor.chain().focus().extendMarkRange("link").unsetLink().run();
    setOpen(false);
  };

  return (
    <Popover open={open} onOpenChange={handleOpenChange}>
      <PopoverTrigger asChild>
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          aria-label="Link"
          aria-pressed={isActive}
          disabled={isDisabled}
          className={toolbarButtonClass(isActive)}
        >
          <LinkIcon />
        </Button>
      </PopoverTrigger>
      <PopoverContent align="start" className="w-72 p-3">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            applyLink();
          }}
          className="space-y-2"
        >
          <Label htmlFor="tiptap-link-url" className="text-xs">
            Link URL
          </Label>
          <Input
            id="tiptap-link-url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://example.com"
            autoFocus
          />
          <div className="flex items-center justify-end gap-1.5">
            {isActive && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={removeLink}
                className="text-destructive hover:text-destructive/80"
              >
                <Trash2 />
                Remove
              </Button>
            )}
            <Button type="submit" size="sm">
              Apply
            </Button>
          </div>
        </form>
      </PopoverContent>
    </Popover>
  );
}

function Toolbar({ editor }: { editor: Editor | null }) {
  if (!editor) return null;

  return (
    <div className="sticky top-0 z-10 flex flex-wrap items-center gap-1 rounded-t-md border-b bg-muted/50 p-1.5">
      {TOOLBAR_ACTIONS.map((action, i) => {
        const startsNewGroup = i > 0 && action.group !== TOOLBAR_ACTIONS[i - 1].group;

        return (
          <div key={action.label} className="flex items-center gap-1">
            {startsNewGroup && <div className="mx-1 h-5 w-px bg-border" />}
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              aria-label={action.label}
              aria-pressed={action.isActive(editor)}
              onClick={() => action.run(editor)}
              className={toolbarButtonClass(action.isActive(editor))}
            >
              {action.icon}
            </Button>
          </div>
        );
      })}
      <div className="mx-1 h-5 w-px bg-border" />
      <LinkButton editor={editor} />
    </div>
  );
}

function TiptapEditorInner({
  id,
  value,
  hasError,
  onChange,
}: {
  id: string;
  value: string;
  hasError?: boolean;
  onChange: (html: string) => void;
}) {
  const editor = useEditor({
    immediatelyRender: false,
    // Re-render on selection changes so toolbar active states stay in sync.
    shouldRerenderOnTransaction: true,
    extensions: [
      StarterKit.configure({
        link: {
          // Don't navigate away when clicking a link inside the editor.
          openOnClick: false,
          defaultProtocol: "https",
        },
      }),
      TextAlign.configure({
        types: ["heading", "paragraph"],
      }),
    ],
    content: value || "",
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
    editorProps: {
      attributes: {
        id,
        // `tiptap` applies the same prose styles the rendered description
        // uses (globals.css), keeping the editor WYSIWYG.
        class: "tiptap min-h-[150px] max-w-none px-3 py-2 text-sm outline-none",
        ...(hasError ? { "aria-invalid": "true" } : {}),
      },
    },
  });

  useEffect(() => {
    if (editor && value !== editor.getHTML()) {
      editor.commands.setContent(value || "");
    }
  }, [value, editor]);

  return (
    <div
      className={cn(
        "rounded-md border border-input bg-background transition-[color,box-shadow] dark:bg-input/30",
        "focus-within:border-ring focus-within:ring-[3px] focus-within:ring-ring/50",
        hasError &&
          "border-destructive ring-destructive/20 dark:ring-destructive/40",
      )}
    >
      <Toolbar editor={editor} />
      <EditorContent editor={editor} />
    </div>
  );
}

const TiptapEditor = <T extends FieldValues>({
  name,
  control,
  label,
  errors,
  containerClass = "space-y-2",
  labelClass,
}: TiptapEditorProps<T>) => {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => (
        <div className={containerClass}>
          {label && (
            <Label htmlFor={name} className={labelClass}>
              {label}
            </Label>
          )}

          <TiptapEditorInner
            id={name}
            value={field.value ?? ""}
            hasError={!!errors?.[name]}
            onChange={field.onChange}
          />

          {errors?.[name] && (
            <p className="text-destructive text-sm mt-1">
              {String(errors[name]?.message)}
            </p>
          )}
        </div>
      )}
    />
  );
};

export default TiptapEditor;